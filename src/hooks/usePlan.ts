import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import planService from '@/services/plan.service'
import { PlanResponse } from '@/types/plan.type'

export const useGetPlans = () => {
  return useQuery({
    queryKey: ['plans'],
    queryFn: () => planService.getPlans(),
  })
}

export const useGetPlanById = (id: string) => {
  return useQuery({
    queryKey: ['plan', id],
    queryFn: () => planService.getPlanById(id),
    enabled: !!id,
  })
}

export const useCreatePlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['createPlan'],
    mutationFn: (payload: { title: string; plan_type?: string }) => planService.createPlan(payload),
    onSuccess: () => {
      toastSuccess('Đã tạo kế hoạch thành công!')
      queryClient.invalidateQueries({ queryKey: ['plans'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      toastError(error.message || 'Đã xảy ra lỗi! Vui lòng thử lại.')
    },
  })
}

export const useUpdatePlan = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['updatePlan', id],
    mutationFn: (payload: Partial<PlanResponse>) => planService.updatePlan(id, payload),
    onSuccess: () => {
      toastSuccess('Cập nhật kế hoạch thành công!')
      queryClient.invalidateQueries({ queryKey: ['plans'] })
      queryClient.invalidateQueries({ queryKey: ['plan', id] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      toastError(error.message || 'Đã xảy ra lỗi! Vui lòng thử lại.')
    },
  })
}

export const useTogglePlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['togglePlanStatus'],
    mutationFn: (id: string) => planService.toggleStatus(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plans'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      toastError(error.message || 'Đã xảy ra lỗi! Vui lòng thử lại.')
    },
  })
}

export const useDeletePlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['deletePlan'],
    mutationFn: (id: string) => planService.deletePlan(id),
    onSuccess: () => {
      toastSuccess('Đã xoá kế hoạch!')
      queryClient.invalidateQueries({ queryKey: ['plans'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      toastError(error.message || 'Đã xảy ra lỗi! Vui lòng thử lại.')
    },
  })
}
