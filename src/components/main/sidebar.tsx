'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CiUser } from 'react-icons/ci'
import { FiHome } from 'react-icons/fi'
import { IoNewspaperOutline } from 'react-icons/io5'
import { TbDatabaseShare } from 'react-icons/tb'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

const menu = [
  { icon: <FiHome size={26} />, key: 'Tổng quan', href: '/admin/dashboard' },
  { icon: <TbDatabaseShare size={26} />, key: 'Tài liệu', href: '/admin/documents' },
  { icon: <IoNewspaperOutline size={26} />, key: 'Bài viết', href: '/admin/posts' },
  { icon: <CiUser size={26} strokeWidth="0.8" />, key: 'Quản lý người dùng', href: '/admin/user' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [active, setActive] = useState('dashboard')

  useEffect(() => {
    const current = menu.find((item) => pathname.startsWith(item.href))
    if (current) {
      setActive(current.key)
    }
  }, [pathname])

  return (
    <aside className="min-h-[calc(100vh-32px)] w-[90px] bg-blue-admin-primary text-white flex flex-col items-center py-4 gap-6 rounded-3xl fixed shadow-xl z-10">
      {menu.map((item) => (
        <Tooltip key={item.key}>
          <TooltipTrigger asChild>
            <Link
              href={item.href}
              onClick={() => setActive(item.key)}
              className={cn(
                'cursor-pointer w-[60px] h-[60px] flex items-center justify-center rounded-2xl transition-all duration-300',
                active === item.key
                  ? 'bg-white text-blue-admin-primary shadow-md'
                  : 'bg-blue-admin-primary/80 text-white hover:bg-blue-admin-primary/90'
              )}
            >
              {item.icon}
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>{item.key}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </aside>
  )
}
