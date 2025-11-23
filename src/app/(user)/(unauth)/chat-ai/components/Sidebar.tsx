import React, { useEffect } from 'react'
import Image from 'next/image'
import { Search } from 'lucide-react'
import { HiOutlinePencilSquare } from 'react-icons/hi2'

import { SessionCardSkeleton } from '@/components/skeleton/SessionCardSkeleton'
import { ChatHistory } from '@/types/chat.type'
import { formatDateRelative } from '@/utils/helpers'

interface SidebarProps {
  isFetchingNextPage: boolean
  chatHistory: Array<ChatHistory>
  activeSession: Partial<ChatHistory>
  handleSetActiveSession: (value: Partial<ChatHistory>) => void
  handleFetchNextPage: () => void
}

export default function Sidebar({
  isFetchingNextPage,
  chatHistory,
  activeSession,
  handleSetActiveSession,
  handleFetchNextPage,
}: SidebarProps) {
  useEffect(() => {
    const sidebarElement = document.getElementById('sidebar-scrollable')

    const handleScroll = () => {
      if (!sidebarElement) return

      const bottom = sidebarElement.scrollTop + sidebarElement.clientHeight >= sidebarElement.scrollHeight

      if (bottom) {
        handleFetchNextPage()
      }
    }

    sidebarElement?.addEventListener('scroll', handleScroll)
    return () => {
      sidebarElement?.removeEventListener('scroll', handleScroll)
    }
  }, [handleFetchNextPage])

  return (
    <aside className="w-80 bg-white border-r lg:flex hidden border-gray-200 flex-col rounded-2xl min-h-screen">
      <div className="p-3">
        <button
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full rounded-lg text-sm cursor-pointer"
          onClick={() =>
            handleSetActiveSession({
              messages: [],
              session_id: '',
            })
          }
        >
          <HiOutlinePencilSquare size={18} className="text-gray-700" />
          <span className="text-gray-800">New chat</span>
        </button>
        <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full rounded-lg text-sm cursor-pointer">
          <Search size={18} className="text-gray-700" />
          <span className="text-gray-800">Search chats</span>
        </button>
      </div>
      <div className="p-4 pt-0 w-full flex flex-col gap-2">
        <p className="text-black/50 text-sm ml-2">Your chats</p>
        <div
          id="sidebar-scrollable"
          className="flex-1 overflow-y-auto overflow-x-hidden max-h-[calc(100vh-85px)] space-y-2 [&::-webkit-scrollbar]:w-1"
        >
          {!chatHistory || chatHistory.length === 0 ? (
            Array.from({ length: 5 }).map((_, index) => <SessionCardSkeleton key={index} />)
          ) : (
            <>
              {chatHistory.map((s) => (
                <div
                  key={s._id}
                  onClick={() =>
                    handleSetActiveSession({
                      messages: s.messages,
                      session_id: s.session_id,
                    })
                  }
                  className={`flex items-center gap-3 p-3 cursor-pointer rounded-xl transition-all border w-[250px] ${
                    activeSession.session_id === s.session_id
                      ? 'bg-blue-50 border-blue-400'
                      : 'border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border">
                    <Image src="https://avatar.iran.liara.run/public" alt={'avt' + s._id} fill />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{s.messages[0]?.content || ''}</p>
                    <span className="text-xs text-gray-500">{formatDateRelative(new Date().toISOString())}</span>
                  </div>
                </div>
              ))}

              {isFetchingNextPage &&
                Array.from({ length: 3 }).map((_, index) => <SessionCardSkeleton key={'loading-' + index} />)}
            </>
          )}
        </div>
      </div>
    </aside>
  )
}
