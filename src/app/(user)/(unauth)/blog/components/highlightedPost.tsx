import React from 'react'
import Image from 'next/image'
import { HiPencil } from 'react-icons/hi2'
import { IoCalendarNumberOutline } from 'react-icons/io5'

interface TravelTipCardProps {
  category: string
  title: string
  date: string
  author: string
  imageUrl: string
  excerpt: string
  link: string
  isOdd?: boolean
}

const TravelTipCard = ({ category, title, date, author, imageUrl, excerpt, link, isOdd }: TravelTipCardProps) => {
  return (
    <div
      className={`${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} flex flex-col gap-16 items-start border-b border-gray-200 pb-10 mb-10`}
    >
      {/* Image section */}
      <div className="relative md:w-1/2 w-full group">
        <div className="w-full h-[300px] overflow-hidden shadow-lg relative rounded-2xl">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <span className="absolute top-4 left-4 bg-white text-gray-800 text-sm px-3 py-1 rounded-md shadow-md font-medium">
          {category}
        </span>
      </div>

      {/* Content section */}
      <div className="md:w-1/2 w-full flex flex-col justify-center">
        <div className="flex items-center text-gray-500 text-sm gap-4 mb-2">
          <div className="flex items-center gap-1">
            <IoCalendarNumberOutline size={14} /> {date}
          </div>
          <div className="flex items-center gap-1">
            <HiPencil size={14} /> by {author}
          </div>
        </div>

        <h2 className="text-2xl font-extrabold text-gray-900 leading-snug">{title}</h2>

        <p className="text-gray-600 mt-3 text-[15px] leading-relaxed">{excerpt}</p>

        <a href={link} className="mt-4 text-green-700 font-semibold hover:underline flex items-center gap-1">
          READ MORE →
        </a>
      </div>
    </div>
  )
}

export default function HighlightedPost() {
  const travelTips = [
    {
      id: 1,
      category: 'Travel Tips',
      title: 'Moving Through: The Everyday Urban Jungle of Your City',
      date: 'October 8, 2019',
      author: 'Alisa Michaeli',
      imageUrl: '/images/young-happy-woman-with-backpack-raising-hand-enjoy-with-nature.jpg',
      excerpt:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim, ad minim veniam...',
      link: '/blog/everyday-urban-jungle',
    },
    {
      id: 2,
      category: 'Travel Tips',
      title: 'Top Hiking Trails in the Peruvian Amazon Rain Forest',
      date: 'October 10, 2019',
      author: 'Alisa Michaeli',
      imageUrl: '/images/young-guy-with-beard-backpack-posing-jungle-cap.jpg',
      excerpt:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim, ad minim veniam...',
      link: '/blog/hiking-trails-amazon',
    },
    {
      id: 3,
      category: 'Tips',
      title: 'Adventure Awaits: How to Embrace the Great Outdoors',
      date: 'October 12, 2019',
      author: 'Alisa Michaeli',
      imageUrl: '/images/hiking-hikers-looking-map.jpg',
      excerpt:
        'Discover how to prepare for your next adventure, from packing smart to finding hidden trails that bring you closer to nature’s beauty.',
      link: '/blog/adventure-awaits',
    },
  ]

  return (
    <section className="min-h-screen flex flex-col justify-between items-center py-20 px-10 gap-6 bg-white">
      <div className="flex flex-col justify-center items-center gap-2">
        <p className="italic text-sm font-[550]">Plan your adventure</p>
        <h3 className="uppercase text-4xl font-bold text-center">
          TRAVEL ESSENTIAL <span className="text-green-800">TIPS</span>
        </h3>
      </div>
      <div className="flex flex-col justify-start items-center gap-2 px-[180px] mt-10">
        {travelTips.map((tip, index) => {
          const isOdd = index % 2 !== 0
          return <TravelTipCard key={tip.id} {...tip} isOdd={isOdd} />
        })}
      </div>
    </section>
  )
}
