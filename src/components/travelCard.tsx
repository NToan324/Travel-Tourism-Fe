import Image from 'next/image'
import { Star } from 'lucide-react'

interface TravelCardProps {
  image: string
  title: string
  location: string
  rating: number
  description: string
  duration: string
  details: string[]
  price: number
  buttonText?: string
}

export const TravelCard = ({
  image,
  title,
  location,
  rating,
  description,
  duration,
  details,
  price,
  buttonText = 'Book Now',
}: TravelCardProps) => {
  return (
    <div className="max-w-sm bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
      {/* Image */}
      <div className="relative h-60 w-full">
        <Image src={image} alt={title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">
            {title}, {location}
          </h3>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-yellow-500" />
            <span className="text-sm font-medium text-gray-700">{rating}</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4">{description}</p>

        <ul className="text-sm text-gray-700 mb-4 space-y-1">
          <li>• {duration}</li>
          {details.map((item, index) => (
            <li key={index}>• {item}</li>
          ))}
        </ul>

        <div className="flex items-center justify-between mt-4">
          <div>
            <p className="text-xs text-gray-500">per person</p>
            <p className="text-2xl font-bold text-gray-900">${price.toLocaleString()}</p>
          </div>
          <button className="bg-black text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all">
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  )
}
