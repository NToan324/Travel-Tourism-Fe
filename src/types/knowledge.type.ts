import { DOCUMENT_STATUS } from '@/constant'

export interface KnowledgeDocumentResponse {
  _id: string
  file_id: string
  file_name: string
  name: string
  url: string
  mime_type: string
  size: number
  type: string
  status: DOCUMENT_STATUS
  createdAt: string
  updatedAt: string
}

export interface CreateKnowledgeDocumentPayload {
  url: string
  public_id?: string
  file_name: string
  name: string
  mime_type: string
  size: number
  topic?: string | null
  location?: string | null
  source?: string | null
}
