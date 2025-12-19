'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { CgMenu } from 'react-icons/cg'
import { FiBookOpen, FiHome, FiMap, FiMessageCircle } from 'react-icons/fi'
import { IoClose } from 'react-icons/io5'

import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth.store'

export default function Header() {
  const path = usePathname()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const [openSidebar, setOpenSidebar] = useState(false)
  const router = useRouter()

  const toggleSidebar = () => setOpenSidebar(!openSidebar)

  const handleLogout = () => {
    logout()
    router.push('/home')
  }

  const menuItems = [
    { name: 'Trang chủ', href: '/home', icon: <FiHome /> },
    { name: 'Kế hoạch', href: '/plan', icon: <FiMap />, isAuth: true },
    { name: 'Trợ lý du lịch', href: '/chat-ai', icon: <FiMessageCircle /> },
    { name: 'Bài viết', href: '/blog?page=1&limit=10', icon: <FiBookOpen /> },
  ]

  return (
    <header className="relative z-50">
      <div className="flex justify-between items-center gap-4 bg-transparent top-0 px-4 md:px-20 py-5 w-full border-b">
        <h3 className="text-[clamp(1.25rem,2.5vw,1.5rem)] tracking-wide font-[550]">TRIPLY</h3>

        {/* --- Desktop Menu --- */}
        <div className="lg:flex hidden justify-between items-center gap-4 p-2 bg-white/80 backdrop-blur-md rounded-full">
          {menuItems.map((item) => {
            const isActive = path.includes(item.href.split('?')[0])
            const isAuth = item.isAuth && !user
            if (isAuth) return null

            return (
              <Link
                href={item.href}
                key={item.name}
                className={`${isActive ? 'bg-blue-700 text-white' : 'text-black'} 
                  transition-all duration-300 rounded-full px-7 text-center py-3 font-[550] text-sm`}
              >
                {item.name}
              </Link>
            )
          })}
        </div>

        <div className="flex justify-center items-center gap-2">
          {user ? (
            <div className="relative hidden md:flex items-center gap-3">
              <p className="font-medium">Xin chào, {user.fullName.split(' ').slice(-1)[0]}</p>
              <div className="relative group">
                <div className="w-10 h-10 rounded-full relative overflow-hidden cursor-pointer">
                  <Image
                    src={user.avatar || 'https://avatar.iran.liara.run/public'}
                    alt="avatar"
                    fill
                    className="object-cover absolute"
                  />
                </div>
                <div
                  className="
                    absolute right-0 mt-3 w-52 p-2 rounded-2xl
                    bg-white/80 backdrop-blur-xl shadow-xl border border-black/10 
                    scale-0 origin-top-right
                    group-hover:opacity-100 group-hover:scale-100
                    transition-all duration-200 z-50
                  "
                >
                  <Link href="/profile">
                    <p className="p-2 rounded-lg hover:bg-blue-100 cursor-pointer">Trang cá nhân</p>
                  </Link>
                  <Link href="/settings">
                    <p className="p-2 rounded-lg hover:bg-blue-100 cursor-pointer">Cài đặt</p>
                  </Link>
                  <p onClick={handleLogout} className="p-2 rounded-lg hover:bg-blue-100 cursor-pointer text-red-600">
                    Đăng xuất
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="lg:flex justify-end items-center gap-2 hidden">
              <Link href={'/signin'} className="font-[550] text-sm cursor-pointer">
                <Button variant="default" className="bg-blue-700 hover:text-white hover:bg-blue-800 rounded-full">
                  Đăng nhập
                </Button>
              </Link>
              <Link href={'/register'} className="font-[550] text-sm cursor-pointer">
                <Button
                  variant="outline"
                  className="border-blue-700 text-blue-700 bg-white hover:bg-white/90 hover:text-blue-800 rounded-full"
                >
                  Đăng ký
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <CgMenu className="lg:hidden flex size-6 ml-2 cursor-pointer" onClick={toggleSidebar} />
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition duration-300 ${
          openSidebar ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleSidebar}
      />

      <aside
        className={`fixed top-0 right-0 h-full w-[75%] max-w-[250px] 
          bg-white/90 backdrop-blur-xl shadow-2xl border-l border-black/10
          z-50 p-6 transition-transform duration-300 ${openSidebar ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-bold text-xl">Menu</h3>
          <IoClose onClick={toggleSidebar} className="size-7 cursor-pointer" />
        </div>

        {user && (
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-12 h-12 rounded-full overflow-hidden group">
              <Image
                src={user.avatar || 'https://avatar.iran.liara.run/public'}
                alt="avatar"
                fill
                className="object-cover cursor-pointer group-hover:scale-105 transition-transform duration-200"
                onClick={() => {
                  router.push('/profile')
                  setOpenSidebar(!openSidebar)
                }}
              />
            </div>
            <div>
              <p className="font-semibold text-lg">{user.fullName.split(' ').slice(-1)[0]}</p>
              <button onClick={handleLogout} className="text-red-600 text-sm hover:underline">
                Đăng xuất
              </button>
            </div>
          </div>
        )}

        {/* Menu Items */}
        <nav className="flex flex-col gap-4">
          {menuItems.map((item) => {
            const isAuth = item.isAuth && !user
            if (isAuth) return null

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpenSidebar(false)}
                className="
                  flex items-center gap-3 text-lg px-3 py-2 rounded-xl 
                  hover:bg-blue-50 transition font-medium
                "
              >
                <span className="text-blue-700 text-xl">{item.icon}</span>
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Auth Buttons Mobile */}
        {!user && (
          <div className="flex flex-col gap-4 mt-10">
            <Link href="/signin" onClick={() => setOpenSidebar(false)}>
              <Button className="w-full rounded-full bg-blue-700 text-white">Đăng nhập</Button>
            </Link>
            <Link href="/register" onClick={() => setOpenSidebar(false)}>
              <Button variant="outline" className="w-full rounded-full text-blue-700 border-blue-700">
                Đăng ký
              </Button>
            </Link>
          </div>
        )}
      </aside>
    </header>
  )
}
