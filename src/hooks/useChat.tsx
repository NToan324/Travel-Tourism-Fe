import { useMutation } from '@tanstack/react-query'

import chatService from '@/services/chat.service'
import { AskQuestion } from '@/types/chat.type'

export const useAskQuestion = () => {
  return useMutation({
    mutationKey: ['ask-question'],
    mutationFn: (payload: AskQuestion) => chatService.askQuestion(payload),
  })
}
