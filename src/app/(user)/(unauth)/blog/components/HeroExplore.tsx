'use client'

import Image from 'next/image'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'

import { useRef, useState } from 'react'
import { type Swiper as SwiperType } from 'swiper/types'

import TravelSliderControls from '@/app/(user)/(unauth)/blog/components/TravelSliderControls'
import { Button } from '@/components/ui/button'
import { PlaceResponse } from '@/types/place.type'

interface HeroExploreProps {
  data: PlaceResponse[]
}

export default function HeroExplore({ ...props }: HeroExploreProps) {
  const onSwiper = useRef<SwiperType>(null)
  const [selectedCard, setSelectedCard] = useState(0)

  const handleNext = () => {
    setSelectedCard((prev) => (prev === props.data.length - 1 ? prev : prev + 1))
    onSwiper.current?.slideNext()
  }

  const handlePrev = () => {
    setSelectedCard((prev) => (prev === 0 ? 0 : prev - 1))
    onSwiper.current?.slidePrev()
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Image
        src={props.data[selectedCard].image_urls[0]}
        alt="bg"
        fill
        className="object-cover object-center transition-all duration-300"
      />

      <div className="absolute inset-0 from-transparent to-black/50 via-20% bg-gradient-to-b"></div>

      <div className="relative z-10 md:flex-row flex-col flex h-full w-full">
        <div className="flex flex-col justify-center px-10 md:px-20 md:pt-0 pt-10 w-full md:w-[55%] text-white">
          <p className="uppercase tracking-wider text-sm md:text-base opacity-80">
            {props.data[selectedCard].city.name}
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mt-3 line-clamp-2 md:line-clamp-3">
            {props.data[selectedCard].name}
          </h1>

          <p className="mt-5 max-w-md opacity-90 text-sm md:text-base line-clamp-3 md:line-clamp-5">
            {props.data[selectedCard].description}
          </p>

          <Button
            variant={'ghost'}
            className="group relative mt-8 px-7 max-w-[150px] overflow-hidden h-12 py-3 rounded-full hover:bg-transparent hover:text-black border text-white font-semibold transition"
          >
            <span className="z-10">Explore Now</span>
            <div className="absolute w-full scale-x-0 group-hover:scale-x-100 h-full origin-left transition-all duration-300 bg-white"></div>
            <div className="absolute w-4 h-14 rotate-20 -left-5 group-hover:left-[110%] transition-all duration-300 bg-black blur-[4px] delay-100"></div>
          </Button>
        </div>
        {/* Right slider */}
        <div className="flex flex-col justify-between absolute bottom-30 md:bottom-20 right-0 w-full md:w-[50%] md:pr-20 md:px-0 px-10">
          <Swiper
            onSwiper={(swiper) => (onSwiper.current = swiper)}
            modules={[Navigation]}
            spaceBetween={20}
            className="w-full"
            slidesPerView={2.5}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {props.data.map((card, i) => {
              const isSelected = selectedCard === i
              return (
                <SwiperSlide key={i} onClick={() => setSelectedCard(i)}>
                  <div
                    className={`${isSelected ? 'border' : ''} flex flex-col justify-start items-center gap-2 w-[110px] h-[150px] md:w-[200px] md:h-[250px] bg-white/10 backdrop-blur-xs p-2 md:p-4 rounded-2xl md:rounded-3xl overflow-hidden relative group cursor-pointer`}
                  >
                    <div
                      className={`${isSelected ? 'hidden' : 'bg-black/50'} inset-0 w-full h-full absolute z-10`}
                    ></div>
                    <div className="text-white md:h-18">
                      <p className="text-[clamp(0.625rem,2vw,0.75rem)] opacity-70">{card.city.name}</p>
                      <p className="font-semibold text-[clamp(0.85rem,2vw,1.125rem)] line-clamp-2">{card.name}</p>
                    </div>
                    <div className="relative w-full h-[60px] md:h-[150px] rounded-xl md:rounded-2xl overflow-hidden">
                      <Image src={card.image_urls[0]} alt={card.name} fill className="object-cover" />
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
          <TravelSliderControls current={selectedCard + 1} onPrev={handlePrev} onNext={handleNext} className="" />
        </div>
      </div>
    </div>
  )
}
