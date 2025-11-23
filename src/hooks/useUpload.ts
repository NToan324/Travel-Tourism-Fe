import { useMutation } from '@tanstack/react-query'

import uploadService from '@/services/upload.service'

export const useUploadImage = () => {
  return useMutation({
    mutationKey: ['uploadImage'],
    mutationFn: (file: File) => uploadService.uploadImage(file),
  })
}
