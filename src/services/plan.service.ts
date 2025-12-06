import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { PaginatedResponse } from '@/types/common.type'
import { PlanResponse } from '@/types/plan.type'

class PlanService {
  getPlans = async () => {
    const response = await axios.get<ApiResponse<PlanResponse[]>>('/plans')
    return response.data
  }

  getPlanById = async (id: string) => {
    const response = await axios.get<ApiResponse<PlanResponse>>(`/plans/${id}`)
    return response.data
  }

  createPlan = async (payload: { title: string; plan_type?: string }) => {
    const response = await axios.post<ApiResponse<PlanResponse>>('/plans', payload)
    return response.data
  }

  updatePlan = async (id: string, payload: Partial<{ title: string; plan_type: string; is_completed: boolean }>) => {
    const response = await axios.put<ApiResponse<PlanResponse>>(`/plans/${id}`, payload)
    return response.data
  }

  toggleStatus = async (id: string) => {
    const response = await axios.patch<ApiResponse<PlanResponse>>(`/plans/${id}/toggle`)
    return response.data
  }

  deletePlan = async (id: string) => {
    const response = await axios.delete<ApiResponse<PlanResponse>>(`/plans/${id}`)
    return response.data
  }
}

const planService = new PlanService()
export default planService
