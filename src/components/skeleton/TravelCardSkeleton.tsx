'use client'

import Skeleton from 'react-loading-skeleton'

import 'react-loading-skeleton/dist/skeleton.css'

import { cn } from '@/lib/utils'

export const TravelCardSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn('max-w-sm bg-white rounded-3xl overflow-hidden shadow-md transition-all duration-300', className)}
    >
      {/* Image skeleton */}
      <div className="relative h-60 w-full">
        <Skeleton height="100%" width="100%" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title + rating row */}
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex-1">
            <Skeleton width="80%" height={18} />
            <Skeleton width="60%" height={14} className="mt-2" />
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1">
            <Skeleton width={20} height={20} circle />
            <Skeleton width={30} height={14} />
          </div>
        </div>

        {/* Description */}
        <div className="my-3 space-y-2">
          <Skeleton height={12} />
          <Skeleton height={12} />
          <Skeleton height={12} width="70%" />
        </div>

        {/* Button */}
        <div className="flex items-center justify-end mt-4">
          <Skeleton width={120} height={36} borderRadius={999} />
        </div>
      </div>
    </div>
  )
}
