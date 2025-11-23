import React from 'react'
import Skeleton from 'react-loading-skeleton'

import 'react-loading-skeleton/dist/skeleton.css'

interface Props {
  isNotEqualHeight?: boolean
  index: number
}

export const DestinationCardSkeleton = ({ isNotEqualHeight, index }: Props) => {
  const cardHeight = isNotEqualHeight ? (index === 0 ? 'h-[500px]' : 'h-[300px]') : 'h-[400px]'

  return (
    <div className={`relative flex ${cardHeight} rounded-4xl overflow-hidden`}>
      {/* Background image skeleton */}
      <Skeleton width="100%" height="100%" baseColor="#3c3c3c" highlightColor="#4b4b4b" className="!absolute inset-0" />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/10 to-transparent"></div>

      {/* Fake floating button */}
      <div className="absolute right-4 top-4">
        <Skeleton width={48} height={48} circle baseColor="#ffffff30" highlightColor="#ffffff50" />
      </div>

      {/* Text placeholders */}
      <div className="absolute bottom-0 p-6 w-full flex flex-col gap-2">
        <Skeleton width="70%" height={20} baseColor="#ffffff50" highlightColor="#ffffff70" />
        <Skeleton width="100%" height={14} baseColor="#ffffff40" highlightColor="#ffffff60" />
        <Skeleton width="80%" height={14} baseColor="#ffffff30" highlightColor="#ffffff50" />
      </div>
    </div>
  )
}
