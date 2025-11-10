'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PlusCircle, Send } from 'lucide-react'
import { LuLayoutDashboard, LuSquareDashedMousePointer } from 'react-icons/lu'
import { v4 as uuid } from 'uuid'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAskQuestion } from '@/hooks/useChat'
import { Message } from '@/types/chat.type'
import { formatDateRelative } from '@/utils/helpers'

interface Session {
  id: string
  title: string
  messages: Message[]
}

export default function AIChatPage() {
  const [scheduleMode, setScheduleMode] = useState(false)
  const [sessions, setSessions] = useState<Session[]>([
    { id: '1', title: 'Travel Assistant ✈️', messages: [] },
    { id: '2', title: 'Vietnam Cuisine 🍜', messages: [] },
  ])
  const { mutateAsync: askQuestion } = useAskQuestion()

  const suggestions = [
    {
      title: 'Find local foods & restaurants',
      icon: '🍜',
      desc: 'Discover the best dishes & dining places in your destination.',
    },
    {
      title: 'Explore tourist attractions',
      icon: '🗺️',
      desc: 'Get top-rated spots and hidden gems to visit nearby.',
    },
    {
      title: 'Plan a travel itinerary',
      icon: '📅',
      desc: 'Let me build a day-by-day travel schedule for your trip.',
    },
    {
      title: 'Find hotels & accommodations',
      icon: '🏨',
      desc: 'Compare stays that suit your style and budget.',
    },
  ]

  const [activeSession, setActiveSession] = useState<Session>(sessions[0])
  const [input, setInput] = useState('')

  const handleSend = async () => {
    if (!input.trim()) return

    // 1️⃣ Thêm tin nhắn user
    const newMessage: Message = { role: 'user', content: input }
    const updated = {
      ...activeSession,
      messages: [...activeSession.messages, newMessage],
    }

    setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? updated : s)))
    setActiveSession(updated)
    setInput('')

    // 2️⃣ Ngay sau đó: hiển thị trạng thái "đang tìm kiếm..."
    const loadingMsg: Message = { role: 'assistant', content: '🔍 Đang tìm kiếm thông tin...' }
    const updatedWithLoading = {
      ...updated,
      messages: [...updated.messages, loadingMsg],
    }

    setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? updatedWithLoading : s)))
    setActiveSession(updatedWithLoading)

    const response = await askQuestion({ session_id: 'session123', message: input })
    // 3️⃣ Sau 2 giây: thay tin nhắn loading bằng phản hồi thật
    const aiReply: Message = {
      role: 'assistant',
      content: response.answer,
    }
    const replacedMessages = updatedWithLoading.messages.slice(0, -1) // bỏ tin "đang tìm kiếm"
    const updatedWithAI = {
      ...updatedWithLoading,
      messages: [...replacedMessages, aiReply],
    }

    setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? updatedWithAI : s)))
    setActiveSession(updatedWithAI)
  }

  const createNewSession = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
    }
    setSessions([newSession, ...sessions])
    setActiveSession(newSession)
  }

  return (
    <section className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="flex items-center justify-between p-4 h-[80px] border-b">
          <Link href={'/'} title="Back to home">
            <LuLayoutDashboard size={24} className="text-blue-600" />
          </Link>

          <Button variant={'ghost'} onClick={createNewSession} className="text-blue-600 hover:text-blue-700">
            <PlusCircle className="size-5" />
          </Button>
        </div>

        <div className="p-3">
          <Input
            type="text"
            placeholder="Search"
            className="w-full px-3 py-2 rounded-xl border h-12 border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-2">
          {sessions.map((session) => (
            <div
              key={session.id}
              onClick={() => setActiveSession(session)}
              className={`flex items-center gap-3 p-3 cursor-pointer rounded-xl transition-all border ${
                activeSession.id === session.id ? 'bg-blue-50 border-blue-400' : 'border-transparent hover:bg-gray-100'
              }`}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden border">
                  <Image src="https://avatar.iran.liara.run/public" alt={session.title} fill className="object-cover" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-gray-900 text-sm truncate">{session.title || 'Unnamed Session'}</p>
                  <span className="text-xs text-gray-500 text-end">{formatDateRelative(new Date().toString())}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">
                  {session.messages.length > 0 ? 'is typing...' : 'No messages yet'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Chat area */}
      <main className="relative flex-1 flex flex-col">
        <header className="p-4 border-b h-[80px] bg-white flex items-center justify-between">
          <h2 className="text-lg font-semibold">AI ChatBox</h2>
          <div className="flex items-center gap-4">
            <div>
              <h3 className="font-semibold text-gray-800">{activeSession.title}</h3>
              <p className="text-sm text-gray-500">AI Assistant Active</p>
            </div>
            <div className="relative w-10 h-10 rounded-full overflow-hidden border">
              <Image src="https://avatar.iran.liara.run/public" alt="AI Avatar" fill className="object-cover" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-4 bg-gray-50">
          {activeSession.messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
              {/* Greeting */}
              <div className="flex justify-start gap-4 flex-col items-start">
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">Hi Traveler 👋,</h1>
                <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mt-2">
                  How may I assist your journey today?
                </h2>
              </div>

              {/* Suggestion cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 max-w-5xl">
                {suggestions.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-start gap-2 p-5 bg-white rounded-2xl border border-gray-200 hover:shadow-md transition-all cursor-pointer"
                  >
                    <span className="text-3xl">{item.icon}</span>
                    <h3 className="font-semibold text-gray-800 text-left">{item.title}</h3>
                    <p className="text-sm text-gray-500 text-left">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSession.messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className="">
                <div
                  className={`max-w-md px-4 py-2 rounded-2xl text-sm ${
                    msg.role === 'user'
                      ? 'mr-14 bg-blue-600 text-white rounded-br-none'
                      : 'ml-14 bg-white border rounded-bl-none'
                  }`}
                >
                  {msg.content}
                </div>
                <div
                  className={`${msg.role === 'user' ? '' : ' flex-row-reverse'} justify-end flex items-center gap-4`}
                >
                  <p className="text-xs">{formatDateRelative(new Date().toString())}</p>
                  <div className="relative w-10 h-10 rounded-full border ">
                    <Image
                      src={'https://avatar.iran.liara.run/public'}
                      alt="user"
                      className="absolute border-black/20"
                      fill
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className="flex-col p-6  flex items-center justify-center gap-2 bottom-5 w-full bg-transparent">
          <div className="flex items-center flex-col w-full focus:ring-2 rounded-3xl focus:ring-blue-500 max-w-3xl px-2 py-2 bg-white border border-gray-200">
            <div className="flex justify-between w-full items-center gap-2">
              <Input
                type="text"
                placeholder="Type your message..."
                className=" outline-none border-none focus-visible:ring-0 h-14 w-full text-sm shadow-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button
                onClick={handleSend}
                className="bg-blue-600 text-white p-2 rounded-full h-10 w-10 hover:bg-blue-700 transition right-0 "
              >
                <Send className="size-4" />
              </Button>
            </div>
            <div className="flex justify-start items-center w-full gap-2 px-2 ">
              <Button
                onClick={() => setScheduleMode((prev) => !prev)}
                variant={'ghost'}
                className={`${scheduleMode ? 'bg-blue-primary text-white hover:bg-blue-primary/80 hover:text-white' : 'text-blue-primary hover:text-blue-primary border-blue-primary hover:bg-white'} flex justify-center items-center gap-2 cursor-pointer border px-4 py-2 rounded-xl`}
              >
                <LuSquareDashedMousePointer />
                <span className="text-xs">Schedule</span>
              </Button>
            </div>
          </div>
          <p className="text-center text-xs text-gray-400 mb-4 mt-2">
            ChatBox may provide inaccurate or outdated information about destinations or events.
          </p>
        </footer>
      </main>
    </section>
  )
}
