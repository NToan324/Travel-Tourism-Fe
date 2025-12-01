'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { v4 } from 'uuid'

import ChatHeader from '@/app/(user)/(unauth)/chat-ai/components/ChatHeader'
import ChatInput from '@/app/(user)/(unauth)/chat-ai/components/ChatInput'
import ChatMessages from '@/app/(user)/(unauth)/chat-ai/components/ChatMessages'
import EmptyState from '@/app/(user)/(unauth)/chat-ai/components/EmptyState'
import Sidebar from '@/app/(user)/(unauth)/chat-ai/components/Sidebar'
import { toastError } from '@/components/main/toastify'
import { MESSAGE_ROLE, RESPONSE_TYPE } from '@/constant'
import { useAskQuestion, useCreateSchedule, useGetChatBySessionId, useInfinteGetChatHistory } from '@/hooks/useChat'
import { useAuthStore } from '@/stores/auth.store'
import { ChatHistory, Message, ScheduleData } from '@/types/chat.type'
import { normalizeResponse } from '@/utils/helpers'

export default function AIChatPage() {
  const user = useAuthStore((state) => state.user)
  const uuid = useRef(v4()).current
  const router = useRouter()
  const searchParams = useSearchParams()

  const [scheduleMode, setScheduleMode] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [input, setInput] = useState('')

  const { data: chatHistory, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfinteGetChatHistory()
  const { mutate: getSessionById } = useGetChatBySessionId()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const maxSizeInBytes = 4 * 1024 * 1024
      if (file.size > maxSizeInBytes) {
        toastError('File size exceeds 4MB limit.')
        return
      }
      setFile(file)
    } else {
      setFile(null)
    }
  }

  const [activeSession, setActiveSession] = useState<Partial<ChatHistory>>(
    chatHistory?.pages[0].data.docs[0] || {
      messages: [],
      session_id: '',
    }
  )

  const handleFectchNextPage = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }

  const { mutateAsync: askQuestion } = useAskQuestion()
  const { mutateAsync: createSchedule } = useCreateSchedule()

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: Message = { role: MESSAGE_ROLE.HUMAN, content: input, timestamp: new Date().toISOString() }
    const updatedSession = {
      ...activeSession,
      messages: [...activeSession.messages!, userMsg],
    }

    setInput('')

    // Add loading message
    const loadingMsg: Message = {
      role: MESSAGE_ROLE.AI,
      content: 'Bạn chờ xíu nha, tôi đang tìm kiếm thông tin cho bạn đây!',
      timestamp: new Date().toISOString(),
      responseType: RESPONSE_TYPE.LOADING,
    }

    const sessionWithLoading = {
      ...updatedSession,
      messages: [...updatedSession.messages, loadingMsg],
    }

    setActiveSession(sessionWithLoading)

    router.replace(`/chat-ai?${activeSession.session_id || uuid}`)

    let response

    if (scheduleMode) {
      response = await createSchedule({ session_id: activeSession.session_id || uuid, message: userMsg.content })
    } else {
      response = await askQuestion({ session_id: activeSession.session_id || uuid, message: userMsg.content })
    }

    // Normalize response
    const normalized = normalizeResponse(response.answer)

    const scheduleData: ScheduleData | undefined = normalized.data
    response = normalized.message

    const finalReply: Message = {
      role: MESSAGE_ROLE.AI,
      content: response,
      data: scheduleData,
      timestamp: new Date().toISOString(),
    }

    const messagesWithoutLoading = sessionWithLoading.messages.slice(0, -1)
    const sessionWithReply = {
      ...sessionWithLoading,
      messages: [...messagesWithoutLoading, finalReply],
    }

    setActiveSession(sessionWithReply)
  }

  const handleSetActiveSession = (session: Partial<ChatHistory>) => {
    setActiveSession(session)
    router.replace(`/chat-ai?${session.session_id}`)
  }

  useEffect(() => {
    const sessionId = searchParams.keys().next().value
    if (sessionId) {
      if (sessionId === activeSession.session_id) return
      getSessionById(sessionId, {
        onSuccess: (res) => {
          setActiveSession({
            messages: res.data.messages,
            session_id: res.data.session_id,
          })
        },
      })
    }
  }, [searchParams])

  useEffect(() => {
    const element = document.getElementById('container')
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset + 80
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }, [])

  return (
    <section className="min-h-screen w-full bg-white flex justify-center items-start p-2 md:p-6">
      <div
        id="container"
        className="w-full bg-[#eff7ff] flex justify-center items-start p-0 md:p-6 mb-6 rounded-4xl gap-4"
      >
        {user && (
          <Sidebar
            chatHistory={chatHistory?.pages.flatMap((page) => page.data.docs) || []}
            activeSession={activeSession}
            handleSetActiveSession={handleSetActiveSession}
            isFetchingNextPage={isFetchingNextPage}
            handleFetchNextPage={handleFectchNextPage}
          />
        )}

        {/* Chat area */}
        <main className="min-h-screen relative w-full flex flex-col md:justify-between justify-start bg-white rounded-2xl">
          <ChatHeader activeSession={activeSession} />

          {activeSession.messages?.length === 0 ? (
            <EmptyState />
          ) : (
            <ChatMessages messages={activeSession.messages || []} />
          )}

          <ChatInput
            input={input}
            setInput={setInput}
            handleSend={handleSend}
            handleFileChange={(e) => handleFileChange(e)}
            scheduleMode={scheduleMode}
            file={file}
            setFile={setFile}
            setScheduleMode={setScheduleMode}
            user={user}
            className="md:relative md:bottom-0 absolute bottom-44"
          />
        </main>
      </div>
    </section>
  )
}
