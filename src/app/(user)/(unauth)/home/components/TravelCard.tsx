import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { slugify } from '@/utils/helpers'

interface TravelCardProps {
  _id?: string
  image: string
  name: string
  location: string
  rating: number
  description: string
  duration: string
  details: string[]
  price: number
  buttonText?: string
  className?: string
}

export const TravelCard = ({
  image,
  name,
  location,
  rating,
  description,
  _id,
  className,
  buttonText = 'Khám phá ngay',
}: TravelCardProps) => {
  return (
    <div
      className={cn(
        'max-w-sm bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300',
        className
      )}
    >
      <div className="relative h-60 w-full">
        <Image src={image} alt={name} fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" />
        <span className="absolute bottom-0 mb-4 left-0 bg-white/10 backdrop-blur-xs text-white border-[0.5px] border-white text-sm px-3 py-1 rounded-r-full">
          {location}
        </span>
      </div>

      <div className="flex justify-between flex-col gap-4 p-6 h-[calc(100%-20rem)]">
        <div className="space-y-2 min-h-[145px]">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{name}</h3>
            <div className="flex items-center gap-1 text-yellow-500 mt-1">
              <Star className="w-4 h-4 fill-yellow-500" />
              <span className="text-sm font-medium text-gray-700">{rating}</span>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-4 line-clamp-4">{description}</p>
        </div>

        <div className="flex justify-end w-full items-center">
          <Link
            href={{
              pathname: `/blog/${slugify(name)}`,
              query: { id: _id },
            }}
          >
            <Button className="bg-black max-w-[120px] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all">
              {buttonText}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
