'use client'

import Skeleton from 'react-loading-skeleton'

export default function TitlePostSkeleton() {
  return (
    <section className="grid grid-cols-3 px-[180px] gap-10 mt-10">
      {/* LEFT MAIN CONTENT */}
      <div className="flex flex-col gap-8 col-span-2">
        {/* Title */}
        <Skeleton height={38} width={'80%'} />

        {/* Description */}
        <div className="flex flex-col gap-2">
          <Skeleton count={3} height={18} />
        </div>

        {/* Relevant reading */}
        <div className="flex flex-col gap-2">
          <Skeleton width={140} height={14} />

          <div className="rounded-2xl h-[200px] w-full flex justify-between items-center gap-4 border border-gray-300 overflow-hidden p-0">
            {/* Image skeleton */}
            <div className="relative w-[400px] h-full">
              <Skeleton className="w-full h-full" />
            </div>

            {/* Text skeleton */}
            <div className="flex flex-col gap-3 p-6">
              <Skeleton width={250} height={16} />
              <Skeleton width={320} height={24} />
            </div>
          </div>
        </div>

        {/* Catalogue */}
        <div>
          <Skeleton width={200} height={24} className="mb-4" />
          <Skeleton count={4} height={18} />
        </div>

        {/* SECTIONS */}
        {[1, 2].map((_, i) => (
          <div className="flex flex-col gap-4 mt-10" key={i}>
            {/* Section title */}
            <Skeleton width={'70%'} height={32} />

            {/* Image */}
            <div className="w-full h-[400px] relative overflow-hidden">
              <Skeleton className="w-full h-full" />
            </div>

            {/* Content */}
            <Skeleton count={4} height={16} />
          </div>
        ))}
      </div>
      <div className="max-w-2xl w-full">
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} height={120} className="rounded-xl" />
          ))}
        </div>
      </div>
    </section>
  )
}
