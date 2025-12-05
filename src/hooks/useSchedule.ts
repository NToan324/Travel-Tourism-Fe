import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import scheduleService from '@/services/schedule.service'
import { useScheduleStore } from '@/stores/schedule.store'
import { GoogleCalendarEventPayload, SchedulePayload } from '@/types/schedule.type'
import { GoogleCalendarEvent } from '@/utils/formatActivityToEvent'

interface ScheduleProps {
  onClose: () => void
}

export const useGetSchedules = () => {
  return useQuery({
    queryKey: ['schedules'],
    queryFn: () => scheduleService.getSchedules(),
  })
}

export const useGetScheduleByUserId = () => {
  const page = useScheduleStore((state) => state.currentPage)
  const limit = useScheduleStore((state) => state.limit)
  const search = useScheduleStore((state) => state.search)
  const from_date = useScheduleStore((state) => state.from_date)
  const to_date = useScheduleStore((state) => state.to_date)

  const params = {
    page,
    limit,
    search,
    from_date,
    to_date,
  }
  return useQuery({
    queryKey: ['scheduleByUserId', params],
    queryFn: () => scheduleService.getScheduleByUserId(params),
  })
}

export const useCreateManualSchedule = () => {
  return useMutation({
    mutationKey: ['createManualSchedule'],
    mutationFn: (payload: SchedulePayload) => scheduleService.createManualSchedule(payload),
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(error.message)
      } else {
        toastError('Please try again later!')
      }
    },
  })
}

export const useUpdateSchedule = (scheduleId: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['updateSchedule', scheduleId],
    mutationFn: (payload: Partial<SchedulePayload>) => scheduleService.updateSchedule(scheduleId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scheduleByUserId'] })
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

export const useCreateCalendarEvent = (props: ScheduleProps) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['createCalendarEvent'],
    mutationFn: (data: GoogleCalendarEventPayload) => scheduleService.createCalendarEvent(data),
    onSuccess: () => {
      toastSuccess('Đã thêm vào Google Calendar thành công!')
      props.onClose()
      queryClient.invalidateQueries({ queryKey: ['scheduleByUserId'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(error.message)
      } else {
        toastError('Đã xảy ra lỗi! Vui lòng thử lại sau.')
      }
      props.onClose()
    },
  })
}
