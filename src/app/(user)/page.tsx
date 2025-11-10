'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import HomePage from '@/app/(user)/(unauth)/home/page'

export default function Home() {
  const router = useRouter()
  useEffect(() => {
    router.replace('/home')
  }, [router])

  return (
    <div className="">
      <HomePage />
    </div>
  )
}
