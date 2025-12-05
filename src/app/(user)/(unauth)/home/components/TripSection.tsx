'use client'

import { useEffect, useState } from 'react'
import Skeleton from 'react-loading-skeleton'

import { TravelCard } from '@/app/(user)/(unauth)/home/components/TravelCard'
import { TravelCardSkeleton } from '@/components/skeleton/TravelCardSkeleton'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { useGetCities } from '@/hooks/useCity'
import { useGetPlaces } from '@/hooks/usePlace'
import { usePlaceStore } from '@/stores/place.store'
import { CityResponse } from '@/types/city.type'
import { PlaceResponse } from '@/types/place.type'

export const TripSection = () => {
  const { data: cities, isLoading: isLoadingCities, isPending: isPendingCities } = useGetCities()
  const { data: places, isLoading: isLoadingAttractions, isPending: isPendingAttractions } = useGetPlaces()
  const setCityId = usePlaceStore((state) => state.setCityId)
  const setCurrentPage = usePlaceStore((state) => state.setCurrentPage)
  const setLimit = usePlaceStore((state) => state.setLimit)

  const [active, setActive] = useState('all')
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(4)

  useEffect(() => {
    if (!api) return
    setCount(places?.data.docs.length || 0)
    setCurrent(api.selectedScrollSnap() + 1)
    api.on('select', () => setCurrent(api.selectedScrollSnap() + 1))
  }, [api, places])

  useEffect(() => {
    setCurrentPage(1)
    setLimit(10)
  }, [])

  const handleSelectCity = (cityId: string) => {
    setActive(cityId)
    setCityId(cityId === 'all' ? '' : cityId)
  }

  return (
    <section className="min-h-screen flex flex-col gap-10 justify-between items-center py-10 md:py-20 px-10 md:px-[140px] lg:px-[220px] bg-white">
      <div className="flex flex-col justify-center items-center gap-4 md:px-20">
        <div className="relative w-full flex flex-col justify-center items-center">
          <h2 className="text-[clamp(1.5rem,5vw,3rem)] text-center font-[550]">
            Thiết kế chuyến đi dành riêng cho bạn
          </h2>
          <p className="text-[clamp(3rem,10vw,12.5rem)] uppercase text-black/5 absolute font-bold tracking-wider">
            Chuyến Đi
          </p>
        </div>
        <p className="mt-7 md:mt-14 w-full md:max-w-3/5 text-center text-black">
          Để chúng tôi giúp bạn tạo ra những kỷ niệm đáng nhớ với các chuyến đi được thiết kế riêng phù hợp với sở thích
          và ngân sách của
        </p>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar py-4 w-full">
        {isLoadingCities || isPendingCities
          ? Array.from({ length: 16 }).map((_, index) => (
              <Skeleton width={80} height={40} className="px-5 py-2 h-12 !rounded-full" key={index} />
            ))
          : cities?.docs.map((item: Partial<CityResponse>) => (
              <Button
                key={item._id}
                onClick={() => handleSelectCity(item._id!)}
                className={`md:px-5 py-3 h-10 md:h-12 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  active === item._id
                    ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {item.name}
              </Button>
            ))}
      </div>

      <Carousel className="w-full md:mt-6" setApi={setApi}>
        <CarouselContent>
          {isLoadingAttractions || isPendingAttractions
            ? Array.from({ length: 3 }).map((_, index) => (
                <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3 px-4 p-4">
                  <TravelCardSkeleton />
                </CarouselItem>
              ))
            : places?.data.docs.map((item: PlaceResponse, index: number) => (
                <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3 px-4 p-4">
                  <TravelCard
                    className="h-[480px]"
                    _id={item._id}
                    image={item.image_urls[0]}
                    name={item.name}
                    location={item.city.name || 'Unknown'}
                    rating={4.7}
                    description={item.description}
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
