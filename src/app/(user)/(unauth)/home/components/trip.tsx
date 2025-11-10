import React, { useEffect, useState } from 'react'

import { TravelCard } from '@/components/travelCard'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel'

export default function TripPage() {
  const [active, setActive] = useState('All Locations')
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(10)

  useEffect(() => {
    if (!api) {
      return
    }
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  const vietnamLocations = [
    { name: 'All Locations' },
    { name: 'Hanoi' },
    { name: 'Ha Long' },
    { name: 'Ninh Binh' },
    { name: 'Hue' },
    { name: 'Da Nang' },
    { name: 'Hoi An' },
    { name: 'Da Lat' },
    { name: 'Nha Trang' },
    { name: 'Phan Thiet' },
    { name: 'Phu Quoc' },
    { name: 'Can Tho' },
    { name: 'Ho Chi Minh City' },
    { name: 'Sapa' },
    { name: 'Ha Giang' },
    { name: 'Moc Chau' },
  ]

  return (
    <section className="min-h-screen flex flex-col justify-between items-center py-20 px-20 bg-white">
      <div className="flex flex-col justify-center items-center gap-4 p-20">
        <div className="relative w-full flex flex-col justify-center items-center">
          <h2 className="text-5xl">Discover Your Perfect Journey</h2>
          <p className="text-[200px] uppercase text-black/5 absolute font-bold">TRIPS</p>
        </div>
        <p className="mt-14 max-w-3/5 text-center text-black">
          From mountain adventures to tranquil beach retreats, we curate personalized travel experiences designed just
          for you.
        </p>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-4 w-full">
        {vietnamLocations.map((item) => (
          <Button
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`px-5 py-2 h-12 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              active === item.name
                ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {item.name}
          </Button>
        ))}
      </div>
      <Carousel className="w-full mt-6" setApi={setApi}>
        <CarouselContent>
          {Array.from({ length: count }).map((_, index) => (
            <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3 px-4 p-4">
              <TravelCard
                image="/images/cau_vang.jpg"
                title="Santorini"
                location="Greece"
                rating={4.7}
                description="Experience the charm of whitewashed villages, crystal-clear waters, and breathtaking sunsets."
                duration="7 Days and 6 Nights"
                details={[
                  'Includes return international flight and hotel stay.',
                  'Travel Dates: May – October 2025',
                  'Booking Deadline: Book by 30 April 2025',
                ]}
                price={2799}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="flex items-center justify-center mt-6 gap-2 w-full">
        {Array.from({ length: count - 2 }).map((_, i) => (
          <div
            onClick={() => api?.scrollTo(i)}
            key={i}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              i === current - 1 ? 'bg-blue-600 w-6' : 'bg-blue-200 w-2'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
