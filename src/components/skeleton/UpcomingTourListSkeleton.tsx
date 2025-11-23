'use client'

import Skeleton from 'react-loading-skeleton'

export default function UpcomingTourListSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-3xl shadow p-6">
      {/* LEFT SIDE – Tour list */}
      <div>
        <Skeleton width={140} height={20} className="mb-4" />

        <div className="space-y-5">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="flex items-center bg-gray-100 justify-between p-3 rounded-2xl">
              <div className="flex items-center gap-4">
                {/* Image skeleton */}
                <Skeleton height={50} width={70} borderRadius={12} />

                <div className="space-y-2">
                  <Skeleton width={150} height={14} />
                  <Skeleton width={120} height={12} />
                  <Skeleton width={80} height={12} />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <Skeleton width={70} height={32} borderRadius={999} />
                <Skeleton width={36} height={36} borderRadius={999} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE – Detail Panel */}
      <div className="flex flex-col gap-4 bg-gray-100 p-4 rounded-2xl">
        {/* Image */}
        <Skeleton height={32} width={56} borderRadius={16} className="mb-2" />

        {/* About */}
        <div className="space-y-2">
          <Skeleton width="90%" height={12} />
          <Skeleton width="95%" height={12} />
          <Skeleton width="80%" height={12} />
        </div>

        {/* Stats */}
        <div className="flex gap-2 justify-between">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex gap-2 flex-col items-center">
              <Skeleton width={80} height={30} borderRadius={12} />
              <Skeleton width={60} height={12} />
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center gap-2">
          <div className="flex justify-between items-center gap-2">
            <Skeleton width={32} height={18} />
            <Skeleton width={80} height={18} />
          </div>
          <div className="flex justify-between items-center gap-2">
            <Skeleton width={32} height={18} />
            <Skeleton width={80} height={18} />
          </div>
        </div>

        {/* Recommended section */}
        <div className="">
          <Skeleton width={150} height={18} />
          <div className="flex flex-col gap-4 mt-3">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="flex items-center gap-4 bg-gray-100 p-2 rounded-xl">
                <Skeleton width={60} height={40} borderRadius={16} />
                <div className="">
                  <Skeleton width={120} height={14} className="mb-2" />
                  <Skeleton width={80} height={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
