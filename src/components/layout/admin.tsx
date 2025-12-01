import React from 'react'

import Sidebar from '@/components/main/sidebar'
import { CommonLayoutProps } from '@/types/common.type'

export const AdminLayout = ({ children }: CommonLayoutProps) => {
  return (
    <div className="flex w-full px-8 py-4">
      <Sidebar />
      <main className="flex-1 bg-white min-h-screen ml-[120px]">{children}</main>
    </div>
  )
}
