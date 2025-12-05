import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { PaginatedResponse, SearchParams } from '@/types/common.type'
import { GoogleCalendarEventPayload, SchedulePayload, ScheduleResponse } from '@/types/schedule.type'
import { GoogleCalendarEvent } from '@/utils/formatActivityToEvent'

class ScheduleService {
  getSchedules = async () => {
    const response = await axios.get<ApiResponse<PaginatedResponse<ScheduleResponse>>>('/schedules')
    return response.data
  }

  getScheduleByUserId = async (params: SearchParams) => {
    const response = await axios.get<ApiResponse<PaginatedResponse<ScheduleResponse>>>(`/schedules/user`, { params })
    return response.data
  }

  createManualSchedule = async (payload: SchedulePayload) => {
    const response = await axios.post<ApiResponse<ScheduleResponse>>('/schedules', payload)
    return response.data
  }

  updateSchedule = async (scheduleId: string, payload: Partial<SchedulePayload>) => {
    const response = await axios.put<ApiResponse<ScheduleResponse>>(`/schedules/${scheduleId}`, payload)
    return response.data
  }

  createCalendarEvent = async (data: GoogleCalendarEventPayload) => {
    const response = await axios.post<ApiResponse<null>>(`/schedules/google-calendar/${data.schedule_id}`, data.payload)
    return response.data
  }
}

const scheduleService = new ScheduleService()
export default scheduleService
