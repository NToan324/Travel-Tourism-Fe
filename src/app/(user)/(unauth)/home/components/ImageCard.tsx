import React from 'react'
import Image from 'next/image'

export const ImageCard = ({ src, alt, height }: { src: string; alt: string; height?: number }) => {
  return (
    <div
      className={`${
        height ? `h-[${height}px]` : 'h-full'
      } group w-full relative rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300`}
    >
      <Image
        src={src}
        alt={alt}
        layout="fill"
        objectFit="cover"
        className="group-hover:scale-105 duration-300 transition-all"
      />
    </div>
  )
}
