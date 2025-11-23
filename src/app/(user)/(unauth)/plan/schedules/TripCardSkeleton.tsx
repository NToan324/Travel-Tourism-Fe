'use client'

import Skeleton from 'react-loading-skeleton'

import 'react-loading-skeleton/dist/skeleton.css'

export default function TripCardSkeleton() {
  return (
    <div className="bg-white overflow-hidden rounded-3xl border shadow-sm pt-0">
      <div className="relative h-40 w-full bg-gray-200">
        <Skeleton className="w-full h-full absolute top-0 !rounded-none" />
      </div>

      <div className="p-6 pb-2">
        <Skeleton height={18} width="70%" />
        <Skeleton height={18} width="50%" className="mt-2" />
      </div>

      <div className="px-6 pb-4 space-y-3 mt-6">
        <div className="flex items-center gap-2 text-sm">
          <Skeleton height={18} width={18} circle />
          <Skeleton height={18} width={200} />
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2">
          <Skeleton height={18} width={18} circle />
          <Skeleton height={18} width={200} />
        </div>

        {/* Weather */}
        <div className="flex items-center gap-2">
          <Skeleton height={18} width={18} circle />
          <Skeleton height={18} width={200} />
        </div>

        {/* Accommodation */}
        <div className="flex items-center gap-2">
          <Skeleton height={18} width={18} circle />
          <Skeleton height={18} width={200} />
        </div>

        {/* Bottom row: price + button */}
        <div className="flex justify-between items-center pt-3">
          <Skeleton width={80} height={24} borderRadius={6} />
          <Skeleton width={100} height={36} borderRadius={8} />
        </div>
      </div>
    </div>
  )
}
