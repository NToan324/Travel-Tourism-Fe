import { SearchParams } from 'next/dist/server/request/search-params'

import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { AIResponse, AskQuestion, ChatHistory, ChatMessageBySessionId, DeleteChatResponse } from '@/types/chat.type'
import { PaginatedResponse } from '@/types/common.type'

class ChatService {
  askQuestion = async (payload: AskQuestion) => {
    const response = await axios.post<AIResponse>('/ask', payload, {
      signal: payload.signal,
      baseURL: process.env.NEXT_PUBLIC_CHAT_API_URL,
    })
    return response.data
  }

  createSchedule = async (payload: AskQuestion) => {
    const response = await axios.post<AIResponse>('/create-schedule', payload, {
      signal: payload.signal,
      baseURL: process.env.NEXT_PUBLIC_CHAT_API_URL,
    })
    return response.data
  }

  getChatHistory = async (search: SearchParams) => {
    const response = await axios.get<ApiResponse<PaginatedResponse<ChatHistory>>>('/chat/history', { params: search })
    return response.data
  }

  getChatBySessionId = async (sessionId: string) => {
    const response = await axios.get<ApiResponse<ChatMessageBySessionId>>(`/chat/${sessionId}`)
    return response.data
  }

  deleteChatBySessionId = async (sessionId: string) => {
    const response = await axios.delete<ApiResponse<DeleteChatResponse>>(`/chat/${sessionId}`)
    return response.data
  }
}

const chatService = new ChatService()
export default chatService
