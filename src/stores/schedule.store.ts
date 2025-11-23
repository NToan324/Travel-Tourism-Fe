import { addDays } from 'date-fns'
import { create } from 'zustand'

import { ScheduleResponse } from '@/types/schedule.type'
import { formatDateTime } from '@/utils/helpers'

interface ScheduleState {
  schedules: ScheduleResponse[]
  search?: string

  currentPage: number
  totalPages: number
  limit: number
  from_date: string
  to_date: string

  setSearch: (search: string) => void

  setCurrentPage: (page: number) => void
  setTotalPages: (total: number) => void
  setLimit: (limit: number) => void
  setFromDate: (from_date: string) => void
  setToDate: (to_date: string) => void
}

export const useScheduleStore = create<ScheduleState>((set) => ({
  schedules: [],
  currentPage: 1,
  totalPages: 1,
  limit: 9,
  from_date: formatDateTime(addDays(new Date(), -7)),
  to_date: formatDateTime(new Date()),

  setSearch: (search: string) => set({ search }),

  setCurrentPage: (currentPage: number) => set({ currentPage }),
  setTotalPages: (totalPages: number) => set({ totalPages }),
  setLimit: (limit: number) => set({ limit }),
  setFromDate: (from_date: string) => set({ from_date }),
  setToDate: (to_date: string) => set({ to_date }),
}))
