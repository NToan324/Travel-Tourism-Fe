import React from 'react'
import Link from 'next/dist/client/link'
import Image from 'next/image'
import { IoIosArrowRoundUp } from 'react-icons/io'

import { Button } from '@/components/ui/button'
import { slugify } from '@/utils/helpers'

interface DestinationCardProps {
  _id: string
  name: string
  description: string
  image_urls: string[]
  isNotEqualHeight?: boolean
  index: number
}

export const DestinationCard = ({
  _id,
  name,
  description,
  image_urls,
  isNotEqualHeight,
  index,
}: DestinationCardProps) => {
  return (
    <div
      className={`relative flex ${
        isNotEqualHeight ? (index === 0 ? 'h-[500px]' : 'h-[300px]') : 'h-[400px]'
      } rounded-4xl overflow-hidden group`}
    >
      <Image
        src={image_urls[0]}
        alt={name}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <Link
        onClick={() => console.log(`/blog/${slugify(name)}`)}
        href={{
          pathname: `/blog/${slugify(name)}`,
          query: { id: _id },
        }}
      >
        <Button className="z-20 bg-white h-12 hover:bg-white/90 rounded-full cursor-pointer font-semibold px-4 absolute right-4 top-4 text-black">
          <IoIosArrowRoundUp className="rotate-45 size-7" />
        </Button>
      </Link>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      <div className="absolute bottom-0 p-6 text-white">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-sm opacity-90 overflow-hidden transition-all duration-300 max-h-[2.5rem] group-hover:max-h-[10rem]">
          {description}
        </p>
      </div>
    </div>
  )
}
