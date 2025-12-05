'use client'

import React from 'react'

import ProfileSidebar from '@/app/(user)/(unauth)/(personal)/profile/components/ProfileSidebar'

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[300px_1fr] bg-white/10 p-8 gap-8">
      <aside className="lg:block hidden">
        <ProfileSidebar />
      </aside>
      <main className="flex flex-col gap-6">{children}</main>
    </div>
  )
}
