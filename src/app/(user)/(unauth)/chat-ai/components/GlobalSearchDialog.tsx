'use client'

import { useEffect, useState } from 'react'
import { DialogTitle } from '@radix-ui/react-dialog'
import { Search } from 'lucide-react'
import { IoSearch } from 'react-icons/io5'

import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

interface GlobalSearchDialogProps {
  data: {
    title: string
    description?: string
    time?: string
    icon?: React.ReactNode
    type?: string
  }[]
}

export default function GlobalSearchDialog({ data }: GlobalSearchDialogProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filtered = data.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full rounded-lg text-sm cursor-pointer">
          <Search size={18} className="text-gray-700" />
          <span className="text-gray-800">Tìm kiếm hội thoại</span>
        </button>
      </DialogTrigger>
      <DialogTitle></DialogTitle>

      <DialogContent className="max-w-[650px] p-0 border-none bg-transparent shadow-none">
        <div className="backdrop-blur-xl bg-white/90 border border-black/10 rounded-2xl p-4 shadow-2xl">
          {/* SEARCH INPUT */}
          <div className="flex items-center gap-1 border-b border-gray-200 pb-3">
            <IoSearch size={20} className="text-gray-500 shrink-0" />
            <Input
              autoFocus
              placeholder="Tìm kiếm hội thoại"
              className="border-none shadow-none focus-visible:outline-none focus-visible:ring-0 text-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* SEARCH RESULT */}
          <div className="max-h-[350px] overflow-y-auto py-3">
            {filtered.length > 0 ? (
              filtered.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer">
                  {item.icon && <span>{item.icon}</span>}
                  <div className="flex flex-col">
                    <span className="font-medium">{item.title}</span>
                    {item.description && <span className="text-sm text-gray-500">{item.description}</span>}
                  </div>
                </div>
              ))
            ) : (
              <div className="py-10 text-center text-gray-500">No results found</div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
