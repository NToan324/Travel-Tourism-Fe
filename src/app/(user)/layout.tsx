import type { Metadata } from 'next'
import { ToastContainer } from 'react-toastify'

import '@/app/globals.css'

import { MainLayout } from '@/components/layout'
import { Provider } from '@/providers/provider'
import { CommonLayoutProps } from '@/types/common.type'

export const metadata: Metadata = {
  title: 'Triply',
  description:
    'Are you ready for an unforgettable adventure? Explore the world with our travel booking platform. Find the best deals on flights, hotels, and vacation packages tailored just for you. Start your journey today!',
}

export default function RootLayout({ children }: CommonLayoutProps) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <Provider>
          <MainLayout>{children}</MainLayout>
          <ToastContainer autoClose={2000} />
        </Provider>
      </body>
    </html>
  )
}
