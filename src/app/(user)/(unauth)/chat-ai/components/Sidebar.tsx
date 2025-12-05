import React, { useEffect } from 'react'
import Image from 'next/image'
import { AiOutlineDelete } from 'react-icons/ai'
import { HiOutlineDotsVertical } from 'react-icons/hi'
import { HiOutlinePencilSquare } from 'react-icons/hi2'
import { LuPencil } from 'react-icons/lu'

import GlobalSearchDialog from '@/app/(user)/(unauth)/chat-ai/components/GlobalSearchDialog'
import { SessionCardSkeleton } from '@/components/skeleton/SessionCardSkeleton'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useAuthStore } from '@/stores/auth.store'
import { ChatHistory } from '@/types/chat.type'
import { formatDateRelative } from '@/utils/helpers'

interface SidebarProps {
  isFetchingNextPage: boolean
  chatHistory: Array<ChatHistory>
  activeSession: Partial<ChatHistory>
  isPending: boolean
  handleSetActiveSession: (value: ChatHistory) => void
  handleFetchNextPage: () => void
  setDeleteSessionId: (value: string | null) => void
}

export default function Sidebar({
  isFetchingNextPage,
  chatHistory,
  activeSession,
  isPending,
  handleSetActiveSession,
  handleFetchNextPage,
  setDeleteSessionId,
}: SidebarProps) {
  const user = useAuthStore((state) => state.user)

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
    <aside className="w-80 bg-white border lg:flex hidden border-gray-200 flex-col rounded-2xl h-full min-h-screen">
      <div className="p-3">
        <button
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full rounded-lg text-sm cursor-pointer"
          onClick={() =>
            handleSetActiveSession({
              messages: [],
              session_id: '',
              _id: '',
              created_at: '',
              user_id: '',
            })
          }
        >
          <HiOutlinePencilSquare size={18} className="text-gray-700" />
          <span className="text-gray-800">Hội thoại mới</span>
        </button>
        <GlobalSearchDialog data={[]} />
      </div>
      <div className="p-4 pt-0 w-full flex flex-col gap-2">
        <p className="text-black/50 text-sm ml-2">Các hội thoại của bạn</p>
        <div
          id="sidebar-scrollable"
          className="flex-1 overflow-y-auto overflow-x-hidden max-h-[calc(100vh-85px)] space-y-2 [&::-webkit-scrollbar]:w-1"
        >
          {!chatHistory || isPending ? (
            Array.from({ length: 5 }).map((_, index) => <SessionCardSkeleton key={index} />)
          ) : (
            <>
              {chatHistory.map((s) => (
                <div
                  key={s._id}
                  onClick={() => {
                    console.log('set active session', s.messages)
                    handleSetActiveSession({
                      messages: s.messages,
                      session_id: s.session_id,
                      _id: s._id,
                      created_at: s.created_at,
                      user_id: s.user_id,
                    })
                  }}
                  className={`flex items-center gap-3 p-3 cursor-pointer rounded-xl transition-all border w-[250px] group ${
                    activeSession.session_id === s.session_id
                      ? 'bg-blue-50 border-blue-400'
                      : 'border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border">
                    <Image
                      src={user?.avatar || 'https://avatar.iran.liara.run/public'}
                      alt={'avt' + s._id}
                      fill
                      objectFit="cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{s.messages[0]?.content || ''}</p>
                    <span className="text-xs text-gray-500 line-clamp-1">
                      {s.messages[0]?.timestamp ? formatDateRelative(s.messages[0]?.timestamp) : ''}
                    </span>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <HiOutlineDotsVertical className="opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto duration-300 transition-all text-gray-600" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-44" align="start">
                      <DropdownMenuItem onClick={() => setDeleteSessionId(s.session_id)}>
                        <AiOutlineDelete />
                        Xóa hội thoại
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <LuPencil />
                        Chỉnh sửa tên
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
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
