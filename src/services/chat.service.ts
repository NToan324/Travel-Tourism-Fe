import { httpClient as axios } from '@/http'
import { AIResponse, AskQuestion } from '@/types/chat.type'

class ChatService {
  askQuestion = async (payload: AskQuestion) => {
    const response = await axios.post<AIResponse>('/ask', payload, { baseURL: process.env.NEXT_PUBLIC_CHAT_API_URL })
    return response.data
  }
}

const chatService = new ChatService()
export default chatService
