import Image from 'next/image'

import { ChatHistory } from '@/types/chat.type'

interface ChatHeaderProps {
  activeSession: Partial<ChatHistory>
}

export default function ChatHeader({ activeSession }: ChatHeaderProps) {
  return (
    <header className="p-4 border-b h-[80px] hidden md:flex items-center justify-between">
      <h2 className="text-[clamp(1rem,4vw,1.125rem)] font-semibold">AI ChatBot</h2>
      <div className="flex items-center gap-4">
        <div className="md:block hidden">
          <h3 className="font-semibold text-gray-800">{activeSession._id}</h3>
          <p className="text-sm text-gray-500">AI Assistant Active</p>
        </div>
        <div className="relative w-10 h-10 rounded-full overflow-hidden border">
          <Image src="/images/ai-bot.png" alt="AI Avatar" fill className="object-cover" />
        </div>
      </div>
    </header>
  )
}
