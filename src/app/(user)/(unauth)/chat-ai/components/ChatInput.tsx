import { Send } from 'lucide-react'
import { IoIosClose } from 'react-icons/io'
import { IoDocumentTextOutline, IoSquare } from 'react-icons/io5'
import { LuSquareDashedMousePointer } from 'react-icons/lu'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { User } from '@/types/auth.type'

interface ChatInputProps {
  input: string
  file: File | null
  scheduleMode: boolean
  user: User | null
  isPending: boolean
  className?: string
  setInput: (value: string) => void
  handleSend: () => void
  setScheduleMode: (value: boolean) => void
  setFile: React.Dispatch<React.SetStateAction<File | null>>
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function ChatInput({
  input,
  className,
  scheduleMode,
  file,
  user,
  isPending,
  setInput,
  handleSend,
  setScheduleMode,
  setFile,
  handleFileChange,
}: ChatInputProps) {
  return (
    <footer className={cn('p-3 flex flex-col items-center gap-2 w-full bg-transparent', className)}>
      <div className="flex flex-col w-full max-w-4xl px-2 py-2 border rounded-3xl">
        <div className="flex items-center gap-2 w-full">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            type="text"
            placeholder="Search"
            className="w-full px-3 py-2 rounded-xl h-12 focus:outline-none focus:ring-0  text-sm"
          />

          <Button onClick={handleSend} className="bg-blue-600 h-10 w-10 rounded-full">
            {isPending ? <IoSquare className="size-4" /> : <Send className="size-4" />}
          </Button>
        </div>

        {/* Schedule button */}
        <div className="flex items-start gap-2 flex-col my-2">
          <div className="flex items-start justify-start gap-2 px-2">
            <>
              <input type="file" hidden id="file" onChange={(e) => handleFileChange(e)} />
              <label htmlFor="file">
                <div
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 h-9 hover:bg-white text-blue-primary border border-blue-primary hover:text-blue-600 transition-colors duration-300 cursor-pointer`}
                >
                  <IoDocumentTextOutline />
                  <span className="text-xs">Tài liệu</span>
                </div>
              </label>
            </>

            {user && (
              <Button
                onClick={() => setScheduleMode(!scheduleMode)}
                variant="ghost"
                className={`${
                  scheduleMode
                    ? 'bg-blue-primary text-white hover:bg-blue-500 hover:text-white'
                    : 'text-blue-primary border border-blue-primary hover:bg-white hover:text-blue-600'
                } flex items-center gap-2 rounded-xl px-4 py-2 transition-colors duration-300`}
              >
                <LuSquareDashedMousePointer />
                <span className="text-xs">Lên lịch trình</span>
              </Button>
            )}
          </div>
          {file && (
            <div className="flex items-center gap-2 mx-2 bg-white h-8 text-black/50 border border-black/50 rounded-2xl px-3 py-1">
              <span className="text-xs max-w-[100px] truncate">File: {file.name}</span>
              <IoIosClose onClick={() => setFile(null)} size={24} className="cursor-pointer" />
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-2">
        Trợ lý có thể giúp bạn lên kế hoạch du lịch, tạo lịch trình và gợi ý các điểm tham quan dựa trên sở thích của
        bạn.
      </p>
    </footer>
  )
}
