import type { Metadata } from 'next'
import { ToastContainer } from 'react-toastify'

import 'react-loading-skeleton/dist/skeleton.css'
import '@/app/globals.css'

import { Roboto } from 'next/font/google'
import { SkeletonTheme } from 'react-loading-skeleton'

import { MainLayout } from '@/components/layout'
import { Provider } from '@/providers/provider'
import { CommonLayoutProps } from '@/types/common.type'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  title: 'Triply',
  description:
    'Are you ready for an unforgettable adventure? Explore the world with our travel booking platform. Find the best deals on flights, hotels, and vacation packages tailored just for you. Start your journey today!',
}

export default function RootLayout({ children }: CommonLayoutProps) {
  return (
    <html lang="en">
      <body className={`antialiased ${roboto.className}`}>
        <Provider>
          <SkeletonTheme baseColor="#e5e7eb" highlightColor="#fff1f2">
            <MainLayout>{children}</MainLayout>
          </SkeletonTheme>
          <ToastContainer autoClose={2000} />
        </Provider>
      </body>
    </html>
  )
}
