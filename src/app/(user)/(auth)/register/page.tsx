'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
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
import { Signup } from '@/types/auth.type'

export default function page() {
  const form = useForm<z.infer<typeof authSchema.register>>({
    resolver: zodResolver(authSchema.register),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const { mutate: signupMutate, isPending } = useAuth().signup

  const handleRegister = (data: z.infer<typeof authSchema.register>) => {
    const payload: Signup = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
    }
    signupMutate(payload)
  }

  return (
    <main className="min-h-[calc(100vh-100px)] flex flex-col lg:flex-row">
      {/* Left side - Form */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-8 py-16">
        <div className="w-full max-w-md">
          <h2 className="text-2xl uppercase font-semibold text-center mb-2 leading-10">
            Create your <br /> Triply account
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Let’s get you started on your next adventure! Fill in your details to join Triply.
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleRegister)} className="space-y-7">
              {/* Full Name */}
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <FloatingInput
                          id="fullName"
                          className="h-12 rounded-xl"
                          value={field.value}
                          onChange={field.onChange}
                        />
                        <FloatingLabel htmlFor="fullName">Full Name</FloatingLabel>
                      </div>
                    </FormControl>
                    {form.formState.errors.fullName && (
                      <p className="text-red-500 text-sm mt-2">{form.formState.errors.fullName.message}</p>
                    )}
                  </FormItem>
                )}
              />

              {/* Email */}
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

              {/* Password */}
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

              {/* Confirm Password */}
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <FloatingInput
                          type={showConfirm ? 'text' : 'password'}
                          id="confirmPassword"
                          className="h-12 rounded-xl"
                          value={field.value}
                          onChange={field.onChange}
                        />
                        {showConfirm ? (
                          <LuEyeOff
                            className="absolute top-[14px] right-3 cursor-pointer text-gray-500"
                            size={20}
                            onClick={() => setShowConfirm(false)}
                          />
                        ) : (
                          <LuEye
                            className="absolute top-[14px] right-3 cursor-pointer text-gray-500"
                            size={20}
                            onClick={() => setShowConfirm(true)}
                          />
                        )}
                        <FloatingLabel htmlFor="confirmPassword">Confirm Password</FloatingLabel>
                      </div>
                    </FormControl>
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
                Create Account
                {isPending && <Loading className="text-white" />}
              </Button>

              <p className="text-center text-sm mt-6 text-gray-500">
                Already have an account?
                <Link href="/signin" className="text-blue-600 ml-1 hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          </Form>
        </div>
      </div>

      {/* Right side - Illustration */}
      <div className="hidden lg:flex justify-center items-center w-1/2 text-white">
        <div className="relative w-full h-full max-w-[400px]">
          <Image src="/svg/traveling_route_girl.svg" alt="traveling_route_girl" fill className="absolute" />
        </div>
      </div>
    </main>
  )
}
