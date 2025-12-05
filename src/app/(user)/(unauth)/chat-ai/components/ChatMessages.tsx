'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import loadingAnimation from '@public/lotties/Loading-Spinner-Dots.json'
import Lottie from 'lottie-react'

import Preview from '@/components/main/Preview'
import { MESSAGE_ROLE, RESPONSE_TYPE } from '@/constant'
import { useAuthStore } from '@/stores/auth.store'
import { Message } from '@/types/chat.type'
import { formatDateRelative } from '@/utils/helpers'
import ReactMarkdownTemplate from '@/utils/reactMarkdown'

interface ChatMessagesProps {
  messages: Message[]
}

export default function ChatMessages({ messages }: ChatMessagesProps) {
  const user = useAuthStore((state) => state.user)
  useEffect(() => {
    const chatContainer = document.getElementById('chat-session')

    if (chatContainer) {
      chatContainer.scrollTo({
        top: chatContainer.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [messages])

  return (
    <div
      id="chat-session"
      className="flex-1 overflow-y-auto overflow-x-hidden py-6 px-4 space-y-4 md:max-h-[calc(100vh-200px)] max-h-[calc(100vh-350px)] bg-white"
    >
      {messages.map((msg, i) => (
        <div key={i} className={`flex ${msg.role === MESSAGE_ROLE.HUMAN ? 'justify-end' : 'justify-start w-full'}`}>
          <div>
            <div
              className={`px-4 md:py-2 py-1 rounded-2xl text-xs md:text-sm overflow-auto ${
                msg.role === MESSAGE_ROLE.HUMAN
                  ? 'mr-12 md:mr-14 bg-blue-600 max-w-md text-white rounded-br-none'
                  : 'ml-12 md:ml-14 bg-white border rounded-bl-none max-w-2/3 md:min-w-[300px]'
              }`}
            >
              <div
                className={`${msg.responseType === RESPONSE_TYPE.LOADING ? 'pb-4' : ''} flex flex-col items-start relative`}
              >
                <ReactMarkdownTemplate content={msg.content} />
                {msg.responseType === RESPONSE_TYPE.LOADING && (
                  <div className="size-20 absolute -left-6 top-5">
                    <Lottie animationData={loadingAnimation} color="#3BB2B8" />
                  </div>
                )}
              </div>
              {msg?.trip_details && <Preview data={msg.trip_details} />}
            </div>
            <div
              className={`${msg.role === MESSAGE_ROLE.HUMAN ? '' : 'flex-row-reverse'} flex justify-end items-center gap-4`}
            >
              <p className="text-xs">{msg.timestamp ? formatDateRelative(msg.timestamp) : ''}</p>

              <div className="relative md:w-10 md:h-10 h-8 w-8 rounded-full border overflow-hidden">
                <Image
                  src={
                    msg.role === MESSAGE_ROLE.HUMAN
                      ? user?.avatar || 'https://avatar.iran.liara.run/public'
                      : 'https://avatar.iran.liara.run/public'
                  }
                  alt={msg.role === MESSAGE_ROLE.HUMAN ? 'user avatar' : 'ai avatar'}
                  className="absolute border-black/20"
                  objectFit="cover"
                  fill
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
