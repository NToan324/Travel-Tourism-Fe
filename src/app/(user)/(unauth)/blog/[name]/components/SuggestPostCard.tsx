'use client'

import Image from 'next/image'
import Link from 'next/link'

import { slugify } from '@/utils/helpers'

interface SuggestPostCardProps {
  _id: string
  image_urls: string[]
  name: string
  description: string
}

export function SuggestPostCard({ image_urls, name, description, _id }: SuggestPostCardProps) {
  return (
    <Link
      href={{
        pathname: `/blog/${slugify(name)}`,
        query: { id: _id },
      }}
      className="relative group rounded-2xl h-[200px] w-full flex justify-between items-center gap-4 border border-gray-300 overflow-hidden bg-white hover:shadow-md transition-shadow"
    >
      <div className="relative w-[400px] h-full rounded-l-2xl overflow-hidden shrink-0">
        <Image
          src={image_urls[0]}
          alt={name}
          fill
          className="object-cover absolute group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 60vw, 400px"
        />
      </div>
      <div className="absolute bg-gradient-to-t from-white/80 via-white/70 to-transparent translate-y-100 group-hover:translate-y-0 w-full h-full transition-all duration-500"></div>
      <div className="flex flex-col gap-2 p-6 absolute -bottom-100 group-hover:bottom-0 left-0 right-0 transition-all duration-500 delay-150">
        <p className="text-sm text-black/70 line-clamp-2">{name}</p>
        <p className="text-black font-bold text-lg leading-tight line-clamp-3">{description}</p>
      </div>
    </Link>
  )
}
