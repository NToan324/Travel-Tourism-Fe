import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { UploadFileResponse, UploadResponse } from '@/types/upload.type'

class UploadService {
  uploadImage = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await axios.post<ApiResponse<UploadResponse>>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return response.data
  }

  uploadFile = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await axios.post<ApiResponse<UploadFileResponse>>('/upload/document', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return response.data
  }
}

const uploadService = new UploadService()
export default uploadService
