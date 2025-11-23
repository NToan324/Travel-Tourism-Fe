import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { IoIosArrowForward } from 'react-icons/io'
import { IoCalendarNumberOutline } from 'react-icons/io5'

import { CityResponse } from '@/types/city.type'
import { convertStringToDate, slugify } from '@/utils/helpers'

interface HighlightedPostProps {
  _id: string
  city: Partial<CityResponse>
  name: string
  created_at: string
  price_range: string
  image_urls: string[]
  description: string
  isOdd?: boolean
}

export default function HighlightedPost({ ...props }: HighlightedPostProps) {
  const { city, name, created_at, image_urls, description, isOdd, _id } = props
  return (
    <div
      className={`${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} flex flex-col gap-16 items-start border-b border-gray-200 pb-10 mb-10`}
    >
      <div className="relative md:w-1/2 w-full group">
        <div className="w-full h-[300px] overflow-hidden shadow-lg relative rounded-2xl">
          <Image
            src={image_urls[0]}
            alt={name}
            fill
            objectFit="cover"
            className="rounded-2xl group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <span className="absolute top-0 mt-4 left-0 bg-white/10 backdrop-blur-xs text-white border-[0.5px] border-white text-sm px-3 py-1 rounded-r-full">
          {city.name}
        </span>
      </div>

      <div className="md:w-1/2 w-full flex flex-col justify-center">
        <div className="flex items-center text-gray-500 text-sm gap-4 mb-2">
          <div className="flex items-center gap-1">
            <IoCalendarNumberOutline size={14} /> {convertStringToDate(created_at)}
          </div>
        </div>

        <h2 className="text-2xl font-extrabold text-gray-900 leading-snug">{name}</h2>

        <p className="text-gray-600 mt-3 text-[15px] leading-relaxed">{description}</p>

        <Link
          href={{
            pathname: `/blog/${slugify(name)}`,
            query: { id: _id },
          }}
          className="mt-4 text-blue-700 font-semibold hover:underline flex items-center gap-1"
        >
          READ MORE <IoIosArrowForward />
        </Link>
      </div>
    </div>
  )
}
