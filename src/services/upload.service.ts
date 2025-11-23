import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { UploadResponse } from '@/types/upload.type'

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
}

const uploadService = new UploadService()
export default uploadService
