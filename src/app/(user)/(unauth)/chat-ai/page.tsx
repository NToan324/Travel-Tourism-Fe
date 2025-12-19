'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { v4 } from 'uuid'

import { ConfirmDeleteModal } from '@/app/(admin)/admin/documents/components/ConfirmDeleteModal'
import ChatHeader from '@/app/(user)/(unauth)/chat-ai/components/ChatHeader'
import ChatInput from '@/app/(user)/(unauth)/chat-ai/components/ChatInput'
import ChatMessages from '@/app/(user)/(unauth)/chat-ai/components/ChatMessages'
import EmptyState from '@/app/(user)/(unauth)/chat-ai/components/EmptyState'
import Sidebar from '@/app/(user)/(unauth)/chat-ai/components/Sidebar'
import { toastError } from '@/components/main/toastify'
import { MESSAGE_ROLE, RESPONSE_TYPE } from '@/constant'
import {
  useAskQuestion,
  useCreateSchedule,
  useDeleteChatBySessionId,
  useGetChatBySessionId,
  useInfinteGetChatHistory,
} from '@/hooks/useChat'
import { useAuthStore } from '@/stores/auth.store'
import { ChatHistory, Message, ScheduleData } from '@/types/chat.type'
import { normalizeResponse } from '@/utils/helpers'

export default function AIChatPage() {
  const user = useAuthStore((state) => state.user)
  const uuid = useRef(v4()).current
  const router = useRouter()
  const searchParams = useSearchParams()
  const [deleteSessionId, setDeleteSessionId] = useState<string | null>(null)

  const [scheduleMode, setScheduleMode] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [input, setInput] = useState('')
  const abortControllerRef = useRef<AbortController | null>(null)

  const { data: chatHistory, fetchNextPage, hasNextPage, isFetchingNextPage, isPending } = useInfinteGetChatHistory()
  const { mutate: getSessionById } = useGetChatBySessionId()
  const { mutate: deleteChatBySessionId, isPending: isDeleting } = useDeleteChatBySessionId({
    onClose: () => {
      setDeleteSessionId(null)
    },
  })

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

  const handleDeleteSession = () => {
    if (deleteSessionId) {
      if (activeSession.session_id === deleteSessionId) {
        router.replace('/chat-ai')
        setActiveSession({
          messages: [],
          session_id: '',
        })
      }
      deleteChatBySessionId(deleteSessionId)
    }
  }

  const [activeSession, setActiveSession] = useState<Partial<ChatHistory>>({
    messages: [],
    session_id: '',
  })

  const handleFectchNextPage = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }

  const { mutateAsync: askQuestion, isPending: isAskingQuestion } = useAskQuestion()
  const { mutateAsync: createSchedule, isPending: isCreatingSchedule } = useCreateSchedule()

  const handleSend = async () => {
    try {
      if (abortControllerRef.current) {
        console.log('Aborting previous request')
        abortControllerRef.current.abort()
        setActiveSession((prev) => {
          const messagesWithoutLoading =
            prev.messages?.filter((msg) => msg.responseType !== RESPONSE_TYPE.LOADING) || []
          return {
            ...prev,
            messages: messagesWithoutLoading,
          }
        })
        abortControllerRef.current = null
        setInput('')
        return
      }

      if (!input.trim()) return

      const controler = new AbortController()
      abortControllerRef.current = controler

      const userMsg: Message = {
        role: MESSAGE_ROLE.HUMAN,
        content: input,
        timestamp: new Date().toISOString(),
        trip_id: null,
        trip_details: null,
      }
      const updatedSession = {
        ...activeSession,
        messages: [...activeSession.messages!, userMsg],
      }

      setInput('')

      const loadingMsg: Message = {
        role: MESSAGE_ROLE.AI,
        content: 'Bạn chờ xíu nha, tôi đang tìm kiếm thông tin cho bạn đây!',
        responseType: RESPONSE_TYPE.LOADING,
        trip_id: null,
        trip_details: null,
      }

      const sessionWithLoading = {
        ...updatedSession,
        messages: [...updatedSession.messages, loadingMsg],
      }

      setActiveSession(sessionWithLoading)

      router.replace(`/chat-ai?${activeSession.session_id || uuid}`)

      let response

      if (scheduleMode) {
        response = await createSchedule({
          session_id: activeSession.session_id || uuid,
          message: userMsg.content,
          signal: controler.signal,
        })
      } else {
        response = await askQuestion({
          session_id: activeSession.session_id || uuid,
          message: userMsg.content,
          signal: controler.signal,
        })
      }

      const normalized = normalizeResponse(response.answer)

      const scheduleData: ScheduleData | undefined = normalized.data
      const timestamp = response.timestamp
      response = normalized.message

      const finalReply: Message = {
        role: MESSAGE_ROLE.AI,
        content: response,
        timestamp: timestamp,
        trip_id: scheduleData ? scheduleData.trip_id : null,
        trip_details: scheduleData || null,
      }

      const messagesWithoutLoading = sessionWithLoading.messages.slice(0, -1)
      const sessionWithReply = {
        ...sessionWithLoading,
        messages: [...messagesWithoutLoading, finalReply],
        session_id: activeSession.session_id || uuid,
      }

      abortControllerRef.current = null
      setActiveSession(sessionWithReply)
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleSetActiveSession = (session: ChatHistory) => {
    if (session.session_id === '') {
      setActiveSession(session)
    }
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
      <div id="container" className="w-full flex justify-center items-start rounded-4xl gap-4">
        {user && (
          <Sidebar
            chatHistory={chatHistory?.pages.flatMap((page) => page.data.docs) || []}
            activeSession={activeSession}
            handleSetActiveSession={handleSetActiveSession}
            isPending={isPending}
            isFetchingNextPage={isFetchingNextPage}
            handleFetchNextPage={handleFectchNextPage}
            setDeleteSessionId={setDeleteSessionId}
          />
        )}

        {/* Chat area */}
        <main className="min-h-screen relative w-full flex overflow-hidden flex-col md:justify-between justify-start bg-white border border-gray-200 rounded-2xl">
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
            isPending={isAskingQuestion || isCreatingSchedule}
          />
        </main>
      </div>
      {deleteSessionId && (
        <ConfirmDeleteModal
          onConfirm={() => handleDeleteSession()}
          onOpenChange={() => setDeleteSessionId(null)}
          open={!!deleteSessionId}
          isPending={isDeleting}
        />
      )}
    </section>
  )
}
