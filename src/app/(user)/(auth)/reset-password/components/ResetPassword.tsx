'use client'

import React, { useState } from 'react'

import 'next/navigation'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { LuEye, LuEyeOff } from 'react-icons/lu'
import z from 'zod'

import Loading from '@/components/main/loading'
import { Button } from '@/components/ui/button'
import { FloatingInput, FloatingLabel } from '@/components/ui/floating-label-input'
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form'
import { useAuth } from '@/hooks/useAuth'
import { authSchema } from '@/schemas/auth.schema'

interface ResetPasswordProps {
  resetToken: string
}

export default function ResetPassword({ resetToken }: ResetPasswordProps) {
  const form = useForm<z.infer<typeof authSchema.resetPassword>>({
    resolver: zodResolver(authSchema.resetPassword),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false)

  const { mutate, isPending } = useAuth().resetPassword

  const handleSubmit = (data: z.infer<typeof authSchema.resetPassword>) => {
    mutate({ resetToken: resetToken, password: data.password })
  }

  return (
    <main>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] gap-10 w-full px-7 pb-4 lg:px-[120px] lg:pb-20 pt-12">
        <div className="flex flex-col gap-3 justify-between items-center">
          <p className="text-2xl font-bold text-center">Đặt lại mật khẩu</p>
          <p className="text-sm text-black/60 text-center">
            Vui lòng nhập mật khẩu mới của bạn bên dưới để khôi phục quyền truy cập vào tài khoản của bạn.
          </p>
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-7 w-full max-w-[320px] md:max-w-[450px] px-[10px]"
          >
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="relative w-full max-w-[420px]">
                    <FormControl>
                      <FloatingInput
                        type={showNewPassword ? 'text' : 'password'}
                        id="newPassword"
                        className="h-12 rounded-[20px]"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    {showNewPassword ? (
                      <LuEyeOff
                        className="absolute top-[14px] right-3 cursor-pointer"
                        size={20}
                        onClick={() => setShowNewPassword(false)}
                      />
                    ) : (
                      <LuEye
                        className="absolute top-[14px] right-3 cursor-pointer"
                        size={20}
                        onClick={() => setShowNewPassword(true)}
                      />
                    )}
                    <FloatingLabel htmlFor="newPassword">Mật khẩu mới</FloatingLabel>
                  </div>
                  {form.formState.errors.password && (
                    <p className="text-red-500 text-sm mt-2">{form.formState.errors.password.message}</p>
                  )}
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <div className="relative w-full max-w-[420px]">
                    <FormControl>
                      <FloatingInput
                        type={showConfirmNewPassword ? 'text' : 'password'}
                        id="confirmNewPassword"
                        className="h-12 rounded-[20px]"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    {showConfirmNewPassword ? (
                      <LuEyeOff
                        className="absolute top-[14px] right-3 cursor-pointer"
                        size={20}
                        onClick={() => setShowConfirmNewPassword(false)}
                      />
                    ) : (
                      <LuEye
                        className="absolute top-[14px] right-3 cursor-pointer"
                        size={20}
                        onClick={() => setShowConfirmNewPassword(true)}
                      />
                    )}
                    <FloatingLabel htmlFor="confirmNewPassword">Xác nhận mật khẩu mới</FloatingLabel>
                  </div>
                  {form.formState.errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-2">{form.formState.errors.confirmPassword.message}</p>
                  )}
                </FormItem>
              )}
            />
            <Button
              disabled={isPending}
              type="submit"
              className="w-full text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl h-12"
            >
              Đặt lại mật khẩu
              {isPending && <Loading />}
            </Button>
          </form>
        </Form>
      </div>
    </main>
  )
}
