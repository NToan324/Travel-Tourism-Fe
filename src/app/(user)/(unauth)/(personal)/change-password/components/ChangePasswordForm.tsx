'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5'

import Loading from '@/components/main/loading'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { authSchema, ChangePasswordSchema } from '@/schemas/auth.schema'

export default function ChangePasswordForm() {
  const [show, setShow] = useState({
    old: false,
    new: false,
    confirm: false,
  })

  const form = useForm<ChangePasswordSchema>({
    resolver: zodResolver(authSchema.changePasswordSchema),
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  const { mutate, isPending } = useAuth().changePassword

  const onSubmit = (values: ChangePasswordSchema) => {
    mutate(
      {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      },
      {
        onSuccess: () => {
          form.reset()
        },
      }
    )
  }

  return (
    <div className="rounded-3xl bg-white border border-black/20 p-6 md:p-8 space-y-6">
      <h2 className="font-bold text-xl md:text-2xl">Đổi mật khẩu</h2>

      <Form {...form}>
        <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
          {/* OLD PASSWORD */}
          <FormField
            control={form.control}
            name="oldPassword"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-base">Mật khẩu hiện tại</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      {...field}
                      type={show.old ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu hiện tại"
                      className="pr-10 h-12"
                    />
                  </FormControl>
                  <button
                    type="button"
                    onClick={() => setShow({ ...show, old: !show.old })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50"
                  >
                    {show.old ? <IoEyeOutline size={20} /> : <IoEyeOffOutline size={20} />}
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* NEW PASSWORD */}
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-base">Mật khẩu mới</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      {...field}
                      type={show.new ? 'text' : 'password'}
                      placeholder="Tạo mật khẩu mới"
                      className="pr-10 h-12"
                    />
                  </FormControl>
                  <button
                    type="button"
                    onClick={() => setShow({ ...show, new: !show.new })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50"
                  >
                    {show.new ? <IoEyeOutline size={20} /> : <IoEyeOffOutline size={20} />}
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* CONFIRM PASSWORD */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="font-medium text-base">Xác nhận mật khẩu mới</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      {...field}
                      type={show.confirm ? 'text' : 'password'}
                      placeholder="Nhập lại mật khẩu mới"
                      className="pr-10 h-12"
                    />
                  </FormControl>
                  <button
                    type="button"
                    onClick={() => setShow({ ...show, confirm: !show.confirm })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50"
                  >
                    {show.confirm ? <IoEyeOutline size={20} /> : <IoEyeOffOutline size={20} />}
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            disabled={isPending}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-5 rounded-2xl h-12"
          >
            Cập nhật mật khẩu
            {isPending && <Loading />}
          </Button>
        </form>
      </Form>
    </div>
  )
}
