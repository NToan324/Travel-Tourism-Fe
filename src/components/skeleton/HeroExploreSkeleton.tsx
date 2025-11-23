'use client'

import Skeleton from 'react-loading-skeleton'

export default function HeroExploreSkeleton() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black/10">
      {/* Fake background */}
      <div className="absolute inset-0 bg-gray-300 animate-pulse"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 md:flex-row flex-col flex h-full w-full">
        {/* LEFT SIDE SKELETON */}
        <div className="flex flex-col justify-center px-10 md:px-20 md:pt-0 pt-10 w-full md:w-[55%] text-white gap-4">
          {/* Small text */}
          <Skeleton width={160} height={18} baseColor="#3c3c3c" highlightColor="#4b4b4b" />

          {/* Title 2 lines */}
          <Skeleton width={280} height={55} baseColor="#3c3c3c" highlightColor="#4b4b4b" />
          <Skeleton width={250} height={55} baseColor="#3c3c3c" highlightColor="#4b4b4b" />

          {/* Description */}
          <Skeleton width={320} height={16} count={3} baseColor="#3c3c3c" highlightColor="#4b4b4b" />

          {/* Button */}
          <Skeleton width={150} height={45} baseColor="#3c3c3c" highlightColor="#4b4b4b" className="rounded-full" />
        </div>

        {/* RIGHT SLIDER SKELETON */}
        <div className="flex flex-col justify-between absolute bottom-30 md:bottom-20 right-0 w-full md:w-[50%] md:pr-20 md:px-0 px-10">
          <div className="gap-5 w-full flex overflow-x-auto">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col w-[110px] h-[150px] md:w-[200px] md:h-[250px] bg-white/10 backdrop-blur-xs rounded-2xl md:rounded-3xl p-2 md:p-4 gap-3 md:gap-1"
              >
                {/* Title skeleton */}
                <Skeleton
                  height={18}
                  className="md:!w-[140px] !w-[50px]"
                  baseColor="#3c3c3c"
                  highlightColor="#4b4b4b"
                />
                <Skeleton
                  height={16}
                  className="md:!w-[110px] !w-[30px]"
                  baseColor="#3c3c3c"
                  highlightColor="#4b4b4b"
                />

                {/* Image skeleton */}
                <Skeleton
                  width={'100%'}
                  baseColor="#3c3c3c"
                  highlightColor="#4b4b4b"
                  className="!rounded-2xl md:h-[150px] h-[40px]"
                />
              </div>
            ))}
          </div>

          {/* Bottom controls */}
          <div className="flex items-center justify-between gap-6 mt-6 w-full">
            {/* Buttons */}
            <div className="flex items-center gap-4">
              <Skeleton circle width={48} height={48} baseColor="#3c3c3c" highlightColor="#4b4b4b" />
              <Skeleton circle width={48} height={48} baseColor="#3c3c3c" highlightColor="#4b4b4b" />
            </div>

            {/* Line */}
            <Skeleton height={3} width={'60%'} baseColor="#3c3c3c" highlightColor="#4b4b4b" />

            {/* Page number */}
            <Skeleton width={40} height={45} baseColor="#3c3c3c" highlightColor="#4b4b4b" />
          </div>
        </div>
      </div>
    </div>
  )
}
