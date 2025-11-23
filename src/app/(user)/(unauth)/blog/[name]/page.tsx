'use client'

import React from 'react'
import { useSearchParams } from 'next/navigation'
import Skeleton from 'react-loading-skeleton'

import TitlePost from '@/app/(user)/(unauth)/blog/[name]/components/TitlePost'
import TitlePostSkeleton from '@/components/skeleton/TitlePostSkeleton'
import { useGetPlaceById } from '@/hooks/usePlace'

export default function page() {
  const searchParams = useSearchParams()
  const { data: places, isPending } = useGetPlaceById(searchParams.get('id') || '')

  return (
    <div className="space-y-10 mb-20">
      {isPending || !places ? (
        <Skeleton className="w-full h-screen" />
      ) : (
        <div
          style={{
            backgroundImage: `url(${places.data.image_urls[0]})`,
            backgroundSize: 'cover',
          }}
          className="relative min-h-screen text-start flex justify-center w-full gap-16 items-start flex-col"
        ></div>
      )}

      {isPending || !places ? <TitlePostSkeleton /> : <TitlePost {...places?.data} />}
    </div>
  )
}
