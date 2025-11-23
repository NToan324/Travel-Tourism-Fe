import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'

import { ApiResponse } from '@/http/types/http.response'
import chatService from '@/services/chat.service'
import { AskQuestion, ChatHistory } from '@/types/chat.type'
import { PaginatedResponse } from '@/types/common.type'

export const useAskQuestion = () => {
  return useMutation({
    mutationKey: ['askQuestion'],
    mutationFn: (payload: AskQuestion) => chatService.askQuestion(payload),
  })
}

export const useCreateSchedule = () => {
  return useMutation({
    mutationKey: ['createSchedule'],
    mutationFn: (payload: AskQuestion) => chatService.createSchedule(payload),
  })
}

export const useGetChatBySessionId = () => {
  return useMutation({
    mutationKey: ['getChatBySessionId'],
    mutationFn: (sessionId: string) => chatService.getChatBySessionId(sessionId),
  })
}

export const useGetChatHistory = () => {
  return useQuery({
    queryKey: ['getChatHistory'],
    queryFn: () => chatService.getChatHistory({ page: '1', limit: '10' }),
  })
}

export const useInfinteGetChatHistory = () => {
  return useInfiniteQuery<ApiResponse<PaginatedResponse<ChatHistory>>, Error>({
    queryKey: ['infiniteGetChatHistory'],
    queryFn: ({ pageParam = 1 }) => chatService.getChatHistory({ page: String(pageParam), limit: '10' }),
    getNextPageParam: (lastPage) => {
      return lastPage.data.pagination.page < lastPage.data.pagination.totalPages
        ? lastPage.data.pagination.page + 1
        : undefined
    },
    initialPageParam: 1,
  })
}
