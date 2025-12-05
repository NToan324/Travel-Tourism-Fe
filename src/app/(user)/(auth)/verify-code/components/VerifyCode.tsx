'use client'

import React, { useEffect, useRef, useState } from 'react'

import 'next/navigation'

import Loading from '@/components/main/loading'
import { toastError } from '@/components/main/toastify'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { formatTimeSecondToMinute } from '@/utils/helpers'

interface VerifyCodeProps {
  userId: string
}

export default function VerifyCode({ userId }: VerifyCodeProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([])
  const [timeLeft, setTimeLeft] = useState(120)

  const { mutate, isPending } = useAuth().verifyOtp
  const { mutate: resendOtpMutate, isPending: isResending } = useAuth().resendOtp

  const handleOnchangeInput = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value
    if (value && index < refs.current.length - 1) {
      refs.current[index + 1]?.focus()
    }
  }

  const handleKeydown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const isNumeric = /[0-9]/.test(e.key)
    const isFunctionKey = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)

    if (!isNumeric && !isFunctionKey) {
      e.preventDefault()
    }
    if (e.key === 'Backspace' && !e.currentTarget.value) {
      const index = refs.current.findIndex((input) => input === e.currentTarget)
      if (index > 0) {
        refs.current[index - 1]?.focus()
      }
    }
  }

  const handleSubmit = () => {
    const otpCode = refs.current.map((input) => input?.value).join('')
    if (otpCode.length < 6) {
      toastError('Please enter the complete 6-digit code.')
      return
    }
    mutate({ userId, otp: otpCode })
  }

  const handleResendOtp = () => {
    resendOtpMutate(userId)
  }

  useEffect(() => {
    if (timeLeft === 0) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  return (
    <main>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] gap-10 w-full px-7 pb-4 lg:px-[120px] lg:pb-20 pt-12">
        <div className="flex flex-col gap-3 justify-between items-center">
          <p className="text-2xl font-bold text-center">Xác thực OTP</p>
          <p className="text-sm text-black/60 text-center">
            Nhập mã xác minh chúng tôi đã gửi đến địa chỉ email của bạn <br />
            để xác minh danh tính và đặt lại mật khẩu của bạn.
          </p>
        </div>
        <div className="space-y-7 w-full max-w-[320px] md:max-w-[550px] px-[10px]">
          <div className="flex justify-center items-center gap-2 md:gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <Input
                tabIndex={index}
                ref={(el) => {
                  refs.current[index] = el
                }}
                onChange={(e) => handleOnchangeInput(e, index)}
                key={index}
                className="w-12 h-12 md:w-16 md:h-16 text-center text-2xl"
                maxLength={1}
                onKeyDown={(e) => {
                  handleKeydown(e)
                }}
              />
            ))}
          </div>
          <Button
            disabled={isPending}
            type="submit"
            onClick={() => handleSubmit()}
            className="w-full text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl h-12"
          >
            Xác nhận mã
            {isPending && <Loading />}
          </Button>
          {timeLeft > 0 ? (
            <p className="text-sm text-black/60 text-center">
              Bạn có thể gửi lại mã trong {formatTimeSecondToMinute(timeLeft)} giây
            </p>
          ) : (
            <div className="text-sm text-black/60 text-center flex justify-center items-center gap-1">
              Bạn chưa nhận được mã?{' '}
              {isResending ? (
                <Loading className="text-blue-600 size-4" />
              ) : (
                <span className="text-blue-600 cursor-pointer" onClick={() => handleResendOtp()}>
                  Resend
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
