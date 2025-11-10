'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { IoIosArrowRoundUp } from 'react-icons/io'

import { Button } from '@/components/ui/button'

export default function Header() {
  const router = useRouter()
  const path = usePathname()
  const menuItems = [
    { name: 'Home', href: '/home' },
    { name: 'Blog', href: '/blog' },
    { name: 'Plan', href: '/plan' },
    { name: 'About', href: '/about' },
  ]
  return (
    <header>
      <div className="flex justify-between items-center gap-4 bg-white px-20 py-5 w-full z-999">
        <div className="flex justify-between items-center gap-1">
          <h3 className={`text-2xl tracking-wide font-[550]`}>TRIPLY</h3>
        </div>
        <div className="flex justify-between items-center gap-4 p-2 bg-white/80 border-white border-1 backdrop-blur-md rounded-full ">
          {menuItems.map((item) => {
            const isActive = path.includes(item.href)
            return (
              <Link
                href={item.href}
                key={item.name}
                className={`${isActive ? 'bg-blue-700 text-white' : 'text-black'} transition-all duration-300 rounded-full px-7 text-center py-3 font-[550] text-sm `}
              >
                {item.name}
              </Link>
            )
          })}
        </div>
        <div className="flex justify-center items-center gap-6">
          <Button
            onClick={() => {
              router.push('/chat-ai')
            }}
            className="bg-gradient-to-r from-black to-white bg-clip-text shadow-lg h-12 hover:bg-gray-100 rounded-full font-semibold px-4 pr-1 text-transparent"
          >
            Plan your trip
            <span className="bg-blue-700 w-10 h-10 rounded-full flex justify-center items-center">
              <IoIosArrowRoundUp className="rotate-45 text-white size-7" />
            </span>
          </Button>
          <Link href={'/signin'} className="font-[550] text-sm cursor-pointer">
            Sign in
          </Link>
          {/* <div className="w-12 h-12 rounded-full relative cursor-pointer overflow-hidden">
            <Image
              src={'https://avatar.iran.liara.run/public'}
              alt="avatar"
              fill
              objectFit="cover"
              className="absolute"
            />
          </div> */}
        </div>
      </div>
    </header>
  )
}
