'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BsPerson } from 'react-icons/bs'
import { GoLock } from 'react-icons/go'
import { IoSettingsOutline } from 'react-icons/io5'
import { LuLogOut } from 'react-icons/lu'
import { PiCalendarLight } from 'react-icons/pi'

import { cn } from '@/lib/utils'

const menuItems = [
  { label: 'Trang cá nhân', href: '/profile', icon: <BsPerson size={18} /> },
  { label: 'Đổi mật khẩu', href: '/change-password', icon: <GoLock size={18} /> },
  {
    label: 'Lịch trình đã lưu',
    href: '/saved-trips',
    icon: <PiCalendarLight size={18} />,
  },
  { label: 'Cài đặt tài khoản', href: '/settings', icon: <IoSettingsOutline size={18} /> },
]

export default function ProfileSidebar() {
  const pathname = usePathname()

  return (
    <div className="rounded-3xl bg-white border border-black/20 p-6 flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all',
                isActive ? 'bg-blue-600 text-white font-semibold' : 'hover:bg-black/5 text-black'
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          )
        })}
      </div>

      {/* Logout */}
      <button
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all mt-4"
        onClick={() => console.log('Logout')}
      >
        <LuLogOut size={18} />
        Đăng xuất
      </button>
    </div>
  )
}
