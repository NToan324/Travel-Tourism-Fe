'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Bell, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'

interface HeaderProps {
  className?: string
  title: string
  subTitle: string
}

const HeaderTitleAdmin = ({ className, title, subTitle }: HeaderProps) => {
  const router = useRouter()
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = () => {
    logout()
    router.replace('/signin')
  }

  return (
    <div className={cn('flex justify-between gap-4 items-center', className)}>
      <div className="space-y-1">
        <p className="text-2xl font-semibold text-gray-700">{title}</p>
        <p className="text-base font-normal text-gray-500">{subTitle}</p>
      </div>

      <div className="flex justify-end items-center gap-4">
        <Button variant="ghost" className="size-10 rounded-full hover:bg-gray-100">
          <Search className="size-6 text-gray-600" />
        </Button>

        <Button variant="ghost" className="size-10 rounded-full hover:bg-gray-100 relative">
          <Bell className="size-6 text-gray-600" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image src="https://avatar.iran.liara.run/public" alt="User Avatar" fill />
              </div>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-52 p-2">
            <DropdownMenuItem className="text-base">Hồ sơ</DropdownMenuItem>
            <DropdownMenuItem className="text-base">Cài đặt</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600 text-base" onClick={handleLogout}>
              Đăng xuất
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default HeaderTitleAdmin
