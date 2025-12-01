import type { Metadata } from 'next'

import '@/app/globals.css'

import { Roboto } from 'next/font/google'
import { ToastContainer } from 'react-toastify'

import { AdminLayout } from '@/components/layout'
import { Provider } from '@/providers/provider'
import { CommonLayoutProps } from '@/types/common.type'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  title: 'COMPX',
  description: 'Your one-stop solution for tech essentials',
}

export default function RootLayout({ children }: CommonLayoutProps) {
  return (
    <html lang="vi">
      <body className={`antialiased ${roboto.className}`}>
        <Provider>
          <ToastContainer autoClose={2000} />
          <AdminLayout>{children}</AdminLayout>
        </Provider>
      </body>
    </html>
  )
}
