import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import attractionService from '@/services/place.service'
import placeService from '@/services/place.service'
import { usePlaceStore } from '@/stores/place.store'
import { CreatePlacePayload } from '@/types/place.type'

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

export const useCreatePlace = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['createPlace'],
    mutationFn: (data: CreatePlacePayload) => placeService.createPlace(data),
    onSuccess: () => {
      toastSuccess('Bạn đã tạo bài viết thành công!')
      queryClient.invalidateQueries({ queryKey: ['places'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(error.message)
      } else {
        toastError('Đã xảy ra lỗi! Vui lòng thử lại sau.')
      }
    },
  })
}

export const useUpdatePlace = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['updatePlace', id],
    mutationFn: (data: Partial<CreatePlacePayload>) => placeService.updatePlace(id, data),
    onSuccess: () => {
      toastSuccess('Bạn đã cập nhật bài viết thành công!')
      queryClient.invalidateQueries({ queryKey: ['places'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(error.message)
      } else {
        toastError('Đã xảy ra lỗi! Vui lòng thử lại sau.')
      }
    },
  })
}
