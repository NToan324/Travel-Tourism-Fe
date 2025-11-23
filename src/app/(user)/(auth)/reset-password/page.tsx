'use client'

import { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import ShoppingCardLoader from '@public/lotties/Shopping Cart Loader.json'
import Lottie from 'lottie-react'

import ResetPassword from '@/app/(user)/(auth)/reset-password/components/ResetPassword'

export default function page() {
  const [resetToken, setResetToken] = useState<string | null>(null)

  useEffect(() => {
    const id = sessionStorage.getItem('resetToken') || ''
    setResetToken(id)
  }, [])

  if (resetToken === null) {
    return (
      <div className="w-full relative flex justify-center flex-col items-center col-span-2 lg:col-span-3 h-screen">
        <Lottie animationData={ShoppingCardLoader} loop={true} />
      </div>
    )
  }

  if (resetToken === '') {
    notFound()
  }

  return <ResetPassword resetToken={resetToken} />
}
