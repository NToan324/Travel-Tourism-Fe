export interface AskQuestion {
  session_id: string
  message: string
}

export interface AIResponse {
  message: string
  answer: string
}

export interface Message {
  role: 'user' | 'assistant'
  content: string
}
