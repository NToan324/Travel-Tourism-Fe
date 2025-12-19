import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { PaginatedResponse, SearchParams } from '@/types/common.type'
import { CreatePlacePayload, PlaceResponse, PlaceWithRelevantResponse } from '@/types/place.type'

class PlaceService {
  getPlaces = async (params?: Partial<SearchParams>) => {
    const response = await axios.get<ApiResponse<PaginatedResponse<PlaceResponse>>>('/places', { params })
    return response.data
  }

  getPlaceById = async (id: string) => {
    const response = await axios.get<ApiResponse<PlaceWithRelevantResponse>>(`/places/${id}`)
    return response.data
  }

  getRelatedPlaces = async (queryParams: string[]) => {
    const response = await axios.get<ApiResponse<PlaceResponse[]>>(`/places/relevant`, {
      params: { placeIds: queryParams },
    })
    return response.data
  }

  createPlace = async (data: CreatePlacePayload) => {
    const response = await axios.post<ApiResponse<PlaceResponse>>('/places', data)
    return response.data
  }

  updatePlace = async (id: string, data: Partial<CreatePlacePayload>) => {
    const response = await axios.put<ApiResponse<PlaceResponse>>(`/places/${id}`, data)
    return response.data
  }
}

const placeService = new PlaceService()
export default placeService
