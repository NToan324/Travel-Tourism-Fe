import { MESSAGE_ROLE, RESPONSE_TYPE } from '@/constant';


export interface AskQuestion {
  session_id: string
  message: string
  signal?: AbortSignal
}

export interface AIResponse {
  message: string
  answer: string | AIScheduleResponse
  timestamp: string
}

export interface AIScheduleResponse {
  message: string
  data: ScheduleData
}

export interface ScheduleData {
  location: string
  duration_days: number
  start_date: string
  end_date: string
  weather_summary: WeatherSummary
  trip_cover_image?: string
  itinerary: ItineraryDay[]
  accommodation: Accommodation
  tips?: string[]
  user_id: string
  trip_id: string
}

export interface WeatherSummary {
  avg_temp: number
  condition: string
  notes?: string
}

export interface ItineraryDay {
  day: number
  title: string
  activities: Activity[]
}

export interface Activity {
  time_start: string
  time_end: string
  description: string
  type: 'Food' | 'Attraction' | 'Transport' | string
}

export interface Accommodation {
  name: string
  address: string
  price_range: string
  notes?: string
}

export interface ChatHistory {
  _id: string
  user_id: string
  session_id: string
  created_at: string
  messages: Message[]
}

export interface Message {
  role: MESSAGE_ROLE
  content: string
  trip_id: string | null
  trip_details: ScheduleData | null
  timestamp?: string
  responseType?: RESPONSE_TYPE
}

export interface ChatMessageBySessionId {
  session_id: string
  messages: Message[]
}

export interface DeleteChatResponse {
  sessionId: string
}