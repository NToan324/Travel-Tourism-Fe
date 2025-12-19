import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { ApiResponse, IHttpErrorResponseDto } from '@/http/types/http.response'
import chatService from '@/services/chat.service'
import { AskQuestion, ChatHistory } from '@/types/chat.type'
import { PaginatedResponse } from '@/types/common.type'

interface ChatProps {
  onClose: () => void
}

export const useAskQuestion = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['askQuestion'],
    mutationFn: (payload: AskQuestion) => chatService.askQuestion(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['infiniteGetChatHistory'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message === 'canceled') return
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình gửi câu hỏi. Vui lòng thử lại!')
      }
    },
  })
}

export const useCreateSchedule = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['createSchedule'],
    mutationFn: (payload: AskQuestion) => chatService.createSchedule(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['infiniteGetChatHistory'] })
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message === 'canceled') return
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình tạo lịch trình. Vui lòng thử lại!')
      }
    },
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

export const useDeleteChatBySessionId = ({ onClose }: ChatProps) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['deleteChatBySessionId'],
    mutationFn: (sessionId: string) => chatService.deleteChatBySessionId(sessionId),
    onSuccess: (session) => {
      if (session.data.sessionId) {
        toastSuccess('Bạn đã xóa hội thoại thành công!')
      } else {
        toastError('Xóa hội thoại thất bại, vui lòng thử lại!')
      }
      queryClient.invalidateQueries({ queryKey: ['infiniteGetChatHistory'] })
      onClose()
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình xóa hội thoại. Vui lòng thử lại!')
      }
      onClose()
    },
  })
}
