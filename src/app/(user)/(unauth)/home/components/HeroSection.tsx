'use client'

import Image from 'next/image'

import { SearchBar } from '@/app/(user)/(unauth)/home/components/SearchBar'

export const HeroSection = () => {
  return (
    <div className="relative overflow-hidden min-h-screen text-center flex justify-center bg-white gap-16 items-center flex-col">
      <div className="md:flex-row flex-col flex justify-center items-center w-full px-10 md:px-20 lg:px-[160px]">
        <div className="relative flex flex-col justify-center items-start gap-6 w-full md:w-1/2 ">
          <Image
            src="/svg/cloud.svg"
            alt="cloud"
            width={50}
            height={50}
            className="absolute -left-20 top-20 md:block hidden"
          />
          <Image
            src="/svg/hot_air_balloon.svg"
            alt="hot air balloon"
            width={35}
            height={35}
            className="absolute right-0 top-15 md:-top-15"
          />
          <div className="w-full max-w-[450px] relative flex justify-center items-start gap-4 flex-col">
            <h1 className="text-[clamp(2rem,4vw,3.75rem)] font-bold m-0 p-0 text-start leading-12 md:leading-[72px] text-black">
              People don't take trips, trips take people
            </h1>
            <Image
              src="/svg/wave.svg"
              alt="wave"
              width={50}
              height={50}
              className="absolute right-[100px] md:right-6 bottom-2 md:bottom-40"
            />
            <p className="leading-10 text-start max-w-[300px] font-normal md:block hidden">
              Trải nghiệm những chuyến đi đáng nhớ với chúng tôi. Khám phá, tận hưởng và tạo nên kỷ niệm suốt đời.
            </p>
          </div>
        </div>
        <div className="relative w-full mt-10 md:max-w-full max-w-[250px] h-[300px] md:w-1/2 flex justify-center items-center">
          <Image
            src="/svg/pattern_star.svg"
            alt="wave"
            width={150}
            height={150}
            className="absolute -left-16 md:scale-100 scale-75 md:left-16 top-20 rotate-5"
          />
          <Image
            src="/svg/plane.svg"
            alt="wave"
            width={45}
            height={45}
            className="absolute -right-4 top-[100%] md:-top-15"
          />
          <Image
            src="/svg/cloud.svg"
            alt="cloud"
            width={50}
            height={50}
            className="absolute -right-20 md:-right-15 top-20 md:top-15"
          />

          <div className="relative h-[250px] w-[300px] lg:h-[380px] bg-blue-300 lg:w-[350px] rounded-2xl">
            <div className="absolute inset-0 -top-10 -right-4">
              <Image src="/images/outfit-traveling.png" alt="Traveler" fill className="object-cover -scale-x-100" />
            </div>
          </div>
        </div>
      </div>
      <SearchBar />
    </div>
  )
}
