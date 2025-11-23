import { create } from 'zustand'

import { PlaceResponse } from '@/types/place.type'

interface ChatState {
  chats: PlaceResponse[]
  search?: string

  currentPage: number
  totalPages: number
  limit: number

  setSearch: (search: string) => void

  setCurrentPage: (page: number) => void
  setTotalPages: (total: number) => void
  setLimit: (limit: number) => void
}

export const useChatStore = create<ChatState>((set) => ({
  chats: [],
  currentPage: 1,
  totalPages: 1,
  limit: 10,

  setSearch: (search: string) => set({ search }),

  setCurrentPage: (currentPage: number) => set({ currentPage }),
  setTotalPages: (totalPages: number) => set({ totalPages }),
  setLimit: (limit: number) => set({ limit }),
}))
