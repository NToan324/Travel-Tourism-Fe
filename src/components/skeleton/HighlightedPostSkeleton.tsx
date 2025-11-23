import Skeleton from 'react-loading-skeleton'

export default function HighlightedPostSkeleton({ isOdd }: { isOdd?: boolean }) {
  return (
    <div
      className={`${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} flex flex-col gap-16 items-start border-b border-gray-200 pb-10 mb-10`}
    >
      {/* LEFT IMAGE SKELETON */}
      <div className="relative md:w-1/2 w-full group">
        <div className="w-full h-[300px] overflow-hidden shadow-lg relative rounded-2xl">
          <Skeleton
            width={800}
            height={400}
            className="md:max-w-[600px] max-w-[340px] lg:max-w-[800px] lg:w-full h-full rounded-2xl"
            baseColor="#e3e3e3"
            highlightColor="#f5f5f5"
          />
        </div>

        {/* City pill */}
        <div className="absolute top-0 mt-4 left-0">
          <Skeleton width={100} height={28} baseColor="#e3e3e3" highlightColor="#f5f5f5" className="rounded-r-full" />
        </div>
      </div>

      {/* RIGHT CONTENT SKELETON */}
      <div className="md:w-1/2 w-full flex flex-col justify-center">
        {/* Date */}
        <div className="flex items-center gap-4 mb-2">
          <Skeleton width={120} height={16} baseColor="#e3e3e3" highlightColor="#f5f5f5" />
        </div>

        {/* Title */}
        <Skeleton width={'70%'} height={28} baseColor="#e3e3e3" highlightColor="#f5f5f5" />

        {/* Description */}
        <div className="mt-3 w-full">
          <Skeleton count={3} height={14} baseColor="#e3e3e3" highlightColor="#f5f5f5" />
        </div>

        {/* Read more */}
        <div className="mt-4">
          <Skeleton width={120} height={18} baseColor="#e3e3e3" highlightColor="#f5f5f5" />
        </div>
      </div>
    </div>
  )
}
