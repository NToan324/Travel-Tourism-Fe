import Skeleton from 'react-loading-skeleton'

import 'react-loading-skeleton/dist/skeleton.css'

export function SessionCardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-transparent w-full">
      {/* Avatar skeleton */}
      <div className="relative w-10 h-10 rounded-full overflow-hidden border">
        <Skeleton circle width={40} height={40} className="absolute left-0 -top-1" />
      </div>

      {/* Title + Date */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        {/* Title */}
        <Skeleton width={140} height={16} />

        {/* Time */}
        <Skeleton width={90} height={12} />
      </div>
    </div>
  )
}
