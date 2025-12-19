import { useMutation } from '@tanstack/react-query'

import { toastError } from '@/components/main/toastify'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import uploadService from '@/services/upload.service'

export const useUploadImage = () => {
  return useMutation({
    mutationKey: ['uploadImage'],
    mutationFn: (file: File) => uploadService.uploadImage(file),
    onError: (error: IHttpErrorResponseDto) => {
      toastError(error.message || 'Đã xảy ra lỗi! Vui lòng thử lại.')
    },
  })
}

export const useUploadFile = () => {
  return useMutation({
    mutationKey: ['uploadFile'],
    mutationFn: (file: File) => uploadService.uploadFile(file),
    onError: (error: IHttpErrorResponseDto) => {
      toastError(error.message || 'Đã xảy ra lỗi! Vui lòng thử lại.')
    },
  })
}
