import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { PaginatedResponse } from '@/types/common.type'
import { FoodResponse } from '@/types/food.type'

class FoodService {
  getFoods = async () => {
    const response = await axios.get<ApiResponse<PaginatedResponse<FoodResponse>>>('/foods')
    return response.data
  }

  getFoodById = async (id: string) => {
    const response = await axios.get<ApiResponse<FoodResponse>>(`/foods/${id}`)
    return response.data
  }
}

const foodService = new FoodService()
export default foodService
