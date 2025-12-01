'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { zodResolver } from '@hookform/resolvers/zod'
import { useGoogleLogin } from '@react-oauth/google'
import { useForm } from 'react-hook-form'
import { LuEye, LuEyeOff } from 'react-icons/lu'
import z from 'zod'

import Loading from '@/components/main/loading'
import { toastError } from '@/components/main/toastify'
import { Button } from '@/components/ui/button'
import { FloatingInput, FloatingLabel } from '@/components/ui/floating-label-input'
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form'
import { useAuth } from '@/hooks/useAuth'
import { authSchema } from '@/schemas/auth.schema'

export default function page() {
  const form = useForm<z.infer<typeof authSchema.login>>({
    resolver: zodResolver(authSchema.login),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const [showPassword, setShowPassword] = useState(false)
  const { mutate: loginMutate, isPending: isPendingLogin } = useAuth().signin
  const { mutate: signinWithGoogleMutate } = useAuth().signinWithGoogle

  const loginWithGoogle = useGoogleLogin({
    onSuccess: (tokenResponse) => signinWithGoogleMutate(tokenResponse.access_token),
    onError: () => toastError('Đăng nhập Google thất bại!'),
  })

  const handleLogin = (data: z.infer<typeof authSchema.login>) => {
    loginMutate(data)
  }

  return (
    <main className="min-h-[calc(100vh-100px)] flex flex-col lg:flex-row">
      {/* Left side - Form */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-8 py-16">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-semibold text-center mb-2">Sign In</h2>
          <p className="text-center text-gray-500 mb-8">Welcome back! Please enter your details</p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-7">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <FloatingInput
                          id="email"
                          className="h-12 rounded-xl"
                          value={field.value}
                          onChange={field.onChange}
                        />
                        <FloatingLabel htmlFor="email">Email</FloatingLabel>
                      </div>
                    </FormControl>
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-sm mt-2">{form.formState.errors.email.message}</p>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <FloatingInput
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          className="h-12 rounded-xl"
                          value={field.value}
                          onChange={field.onChange}
                        />
                        {showPassword ? (
                          <LuEyeOff
                            className="absolute top-[14px] right-3 cursor-pointer text-gray-500"
                            size={20}
                            onClick={() => setShowPassword(false)}
                          />
                        ) : (
                          <LuEye
                            className="absolute top-[14px] right-3 cursor-pointer text-gray-500"
                            size={20}
                            onClick={() => setShowPassword(true)}
                          />
                        )}
                        <FloatingLabel htmlFor="password">Password</FloatingLabel>
                      </div>
                    </FormControl>
                    {form.formState.errors.password && (
                      <p className="text-red-500 text-sm mt-2">{form.formState.errors.password.message}</p>
                    )}
                  </FormItem>
                )}
              />

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-blue-500" /> Remember for 30 Days
                </label>
                <Link href="/forgot-password" className="text-blue-600 hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button
                disabled={isPendingLogin}
                type="submit"
                className="w-full text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl h-12"
              >
                Sign In
                {isPendingLogin && <Loading />}
              </Button>

              <div className="flex justify-center items-center gap-4 mt-4">
                <span className="inline-block w-full max-w-[80px] h-px bg-gray-200"></span>
                <span className="text-gray-500 text-sm">OR</span>
                <span className="inline-block w-full max-w-[80px] h-px bg-gray-200"></span>
              </div>

              <div className="flex justify-center items-center gap-4 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl text-wrap h-12 text-sm w-full max-w-[150px] md:max-w-[240px]"
                  onClick={() => loginWithGoogle()}
                >
                  <div className="relative size-6 shrink-0">
                    <Image src="/svg/google.svg" alt="Google" fill objectFit="cover" />
                  </div>
                  <p className="flex gap-1">
                    <span className="md:block hidden">Sign in with</span>
                    Google
                  </p>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl h-12 text-sm w-full max-w-[150px] md:max-w-[240px]"
                >
                  <div className="relative size-6 shrink-0">
                    <Image src="/svg/facebook.svg" alt="Facebook" fill objectFit="cover" />
                  </div>
                  <p className="flex gap-1">
                    <span className="md:block hidden">Sign in with</span>
                    Facebook
                  </p>
                </Button>
              </div>

              <p className="text-center text-sm mt-6 text-gray-500">
                Don’t have an account?
                <Link href="/register" className="text-blue-600 ml-1 hover:underline">
                  Sign up
                </Link>
              </p>
            </form>
          </Form>
        </div>
      </div>

      {/* Right side - Welcome */}
      <div className="hidden lg:flex flex-col justify-center items-center w-1/2 text-white relative">
        <Image src="/svg/traveling_route.svg" alt="wave" fill className="absolute -left-15 bottom-15 max-w-[600px]" />
      </div>
    </main>
  )
}
