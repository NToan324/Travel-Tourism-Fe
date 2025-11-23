'use client'

import React, { useEffect } from 'react'
import { ScrollProgress, ScrollProgressProvider } from '@components/animate-ui/primitives/animate/index'

import Footer from '@/components/main/Footer'
import Header from '@/components/main/Header'
import { useAuth } from '@/hooks/useAuth'
import { useAuthStore } from '@/stores/auth.store'
import { CommonLayoutProps } from '@/types/common.type'

export const MainLayout = ({ children }: CommonLayoutProps) => {
  const { data } = useAuth().getMeById
  const setUser = useAuthStore((state) => state.setUser)
  useEffect(() => {
    if (data) {
      setUser(data.data)
    }
  }, [data])
  return (
    <div>
      <ScrollProgressProvider global>
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
      </ScrollProgressProvider>
    </div>
  )
}
