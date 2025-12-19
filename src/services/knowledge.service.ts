import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { PaginatedResponse } from '@/types/common.type'
import { CreateKnowledgeDocumentPayload, KnowledgeDocumentResponse } from '@/types/knowledge.type'

class KnowledgeService {
  fetchKnowledgeBase = async () => {
    const response = await axios.get<ApiResponse<PaginatedResponse<KnowledgeDocumentResponse>>>('/admin/knowledge')
    return response.data
  }

  syncKnowledgeDocument = async (id: string) => {
    const response = await axios.post<ApiResponse<KnowledgeDocumentResponse>>(`/admin/knowledge/${id}/sync`, {})
    return response.data
  }

  desyncKnowledgeDocument = async (id: string) => {
    const response = await axios.post<ApiResponse<KnowledgeDocumentResponse>>(`/admin/knowledge/${id}/desync`, {})
    return response.data
  }

  createKnowledgeDocument = async (payload: CreateKnowledgeDocumentPayload) => {
    const response = await axios.post<ApiResponse<KnowledgeDocumentResponse>>('/admin/knowledge', payload)
    return response.data
  }
}

const knowledgeService = new KnowledgeService()
export default knowledgeService
