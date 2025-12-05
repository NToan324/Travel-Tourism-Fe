'use client'

import Skeleton from 'react-loading-skeleton'

import 'react-loading-skeleton/dist/skeleton.css'

import { cn } from '@/lib/utils'

interface TourCardSkeletonProps {
  className?: string
}

export default function TourCardSkeleton({ className }: TourCardSkeletonProps) {
  return (
    <div className={cn('bg-white relative rounded-3xl min-w-[300px] shadow w-1/3 overflow-hidden', className)}>
      {/* IMAGE */}
      <div className="relative -top-1 h-40 w-full">
        <Skeleton height="100%" width="100%" className="!rounded-none" />
      </div>

      {/* LOCATION BADGE */}
      <div className="mt-4 absolute -left-5">
        <Skeleton height={36} width={140} borderRadius={999} />
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col gap-4 mt-8">
        {/* Title + description */}
        <div className="flex flex-col gap-0.5 w-full pt-4">
          <div className="flex flex-col gap-0.5 mt-1">
            <Skeleton width="80%" height={16} />
            <Skeleton width="100%" height={12} />
            <Skeleton width="90%" height={12} />
          </div>
        </div>

        {/* Duration + button */}
        <div className="flex justify-between items-center w-full">
          <Skeleton width={60} height={12} />
          <Skeleton width={90} height={36} borderRadius={999} />
        </div>
      </div>
    </div>
  )
}
