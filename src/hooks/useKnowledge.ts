import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import knowledgeService from '@/services/knowledge.service'
import { CreateKnowledgeDocumentPayload } from '@/types/knowledge.type'

export const useGetKnowledgeBase = () => {
  return useQuery({
    queryKey: ['knowledgeBase'],
    queryFn: () => knowledgeService.fetchKnowledgeBase(),
  })
}

export const useSyncKnowledgeDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['syncKnowledgeDocument'],
    mutationFn: (id: string) => knowledgeService.syncKnowledgeDocument(id),
    onSuccess: (data) => {
      toastSuccess(`Tài liệu "${data.data.name}" đang được đồng bộ hóa!`)
      queryClient.invalidateQueries({ queryKey: ['knowledgeBase'] })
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

export const useDesyncKnowledgeDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['desyncKnowledgeDocument'],
    mutationFn: (id: string) => knowledgeService.desyncKnowledgeDocument(id),
    onSuccess: (data) => {
      toastSuccess(`Tài liệu "${data.data.name}" đã được hủy đồng bộ hóa!`)
      queryClient.invalidateQueries({ queryKey: ['knowledgeBase'] })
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

export const useCreateKnowledgeDocument = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['createKnowledgeDocument'],
    mutationFn: (payload: CreateKnowledgeDocumentPayload) => knowledgeService.createKnowledgeDocument(payload),
    onSuccess: () => {
      toastSuccess('Tài liệu đã được tải lên thành công!')
      queryClient.invalidateQueries({ queryKey: ['knowledgeBase'] })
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
