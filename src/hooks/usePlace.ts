import { useQuery } from '@tanstack/react-query'

import attractionService from '@/services/place.service'
import { usePlaceStore } from '@/stores/place.store'

export const useGetPlaces = () => {
  const search = usePlaceStore((state) => state.search)
  const cityId = usePlaceStore((state) => state.cityId)
  const page = usePlaceStore((state) => state.currentPage)
  const limit = usePlaceStore((state) => state.limit)
  const params = {
    search,
    cityId,
    page,
    limit,
  }

  return useQuery({
    queryKey: ['places', params],
    queryFn: () => attractionService.getPlaces(params),
  })
}

export const useGetDestinationPlaces = () => {
  return useQuery({
    queryKey: ['destinationPlaces'],
    queryFn: () => attractionService.getPlaces(),
  })
}

export const useGetPlaceById = (id: string) => {
  return useQuery({
    queryKey: ['place', id],
    queryFn: () => attractionService.getPlaceById(id),
  })
}

export const useGetRelatedPlaces = (placeIds: string[]) => {
  return useQuery({
    queryKey: ['relatedPlaces', placeIds],
    queryFn: () => attractionService.getRelatedPlaces(placeIds),
  })
}
