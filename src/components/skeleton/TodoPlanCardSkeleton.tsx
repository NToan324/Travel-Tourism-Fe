'use client'

import { Skeleton } from '@/components/ui/skeleton'

export default function TodoPlanCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl shadow p-6 w-full">
      {/* Title */}
      <Skeleton className="h-5 w-56 rounded-md mb-4" />

      {/* List skeleton */}
      <div className="space-y-4 max-h-60 overflow-hidden">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3">
            {/* Icon placeholder */}
            <Skeleton className="h-5 w-5 rounded-full" />

            {/* Text placeholder */}
            <Skeleton className="h-4 w-[80%] rounded-md" />
          </div>
        ))}
      </div>

      {/* Add button skeleton */}
      <Skeleton className="h-10 w-full rounded-full mt-5" />
    </div>
  )
}
