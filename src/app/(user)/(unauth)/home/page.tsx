'use client'

import Image from 'next/image'
import { FaHotel } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { FiSearch } from 'react-icons/fi'
import { MdFastfood } from 'react-icons/md'

import BlogPage from '@/app/(user)/(unauth)/home/components/blog'
import ExplorePage from '@/app/(user)/(unauth)/home/components/explore'
import TripPage from '@/app/(user)/(unauth)/home/components/trip'
import { Button } from '@/components/ui/button'

export default function page() {
  return (
    <div className="h-full w-full">
      <div className="relative min-h-screen text-center flex justify-center bg-white gap-16 items-center flex-col">
        <div className="flex justify-center items-center w-full px-[160px]">
          <div className="relative flex flex-col justify-center items-start gap-6 w-1/2 ">
            <Image src="/svg/cloud.svg" alt="wave" width={50} height={50} className="absolute -left-15 -top-15" />
            <Image
              src="/svg/hot_air_balloon.svg"
              alt="wave"
              width={35}
              height={35}
              className="absolute right-0 -top-15"
            />
            <div className="w-full max-w-[450px] relative flex justify-center items-start gap-4 flex-col">
              <h1 className="text-6xl font-bold m-0 p-0 text-start leading-[72px] text-black">
                People don't take trips, trips take people
              </h1>
              <Image src="/svg/wave.svg" alt="wave" width={50} height={50} className="absolute right-6 bottom-40" />
              <p className="leading-10 text-start max-w-[300px] font-[550]">
                Experience the thrill of exploring new places and creating unforgettable memories!
              </p>
            </div>
          </div>
          <div className="relative w-1/2 flex justify-center items-center">
            <Image
              src="/svg/pattern_star.svg"
              alt="wave"
              width={150}
              height={150}
              className="absolute left-16 top-20 rotate-5"
            />
            <Image src="/svg/plane.svg" alt="wave" width={45} height={45} className="absolute right-0 -top-15" />
            <Image src="/svg/cloud.svg" alt="wave" width={50} height={50} className="absolute -right-15 top-15" />

            <div className="relative h-[380px] w-[350px] bg-blue-300 rounded-2xl">
              <div className="absolute inset-0 -top-10 -right-4">
                <Image src="/images/outfit-traveling.png" alt="Traveler" fill className="object-cover -scale-x-100" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white border shadow-2xl shadow-blue-200 flex justify-between items-center gap-4 p-3 rounded-full w-full h-20 max-w-[80%]">
          <div className="flex justify-baseline items-center gap-4">
            <div className="rounded-full bg-blue-100 w-14 h-14 flex justify-center items-center">
              <FaLocationDot className="text-blue-600" size={18} />
            </div>
            <div className="flex text-black flex-col justify-center items-start gap-1">
              <p className="font-[550] text-lg">Location</p>
              <input
                type="text"
                placeholder="Enter your destination"
                className="bg-none text-sm border-none outline-none"
              />
            </div>
          </div>
          <div className="flex justify-baseline items-center gap-4">
            <div className="rounded-full bg-orange-100 w-14 h-14 flex justify-center items-center">
              <MdFastfood className="text-orange-600" size={18} />
            </div>
            <div className="flex text-black flex-col justify-center items-start gap-1">
              <p className="font-[550] text-lg">Food</p>
              <input
                type="text"
                placeholder="Enter your favorite food"
                className="bg-none text-sm border-none outline-none"
              />
            </div>
          </div>
          <div className="flex justify-baseline items-center gap-4">
            <div className="rounded-full bg-green-100 w-14 h-14 flex justify-center items-center">
              <FaHotel className="text-green-600" size={18} />
            </div>
            <div className="flex text-black flex-col justify-center items-start gap-1">
              <p className="font-[550] text-lg">Hotel</p>
              <input type="text" placeholder="Enter your hotel" className="bg-none text-sm border-none outline-none" />
            </div>
          </div>
          <Button className="rounded-full bg-blue-600 hover:bg-blue-700 h-full flex justify-between px-2 items-center gap-2">
            <span className="ml-4">Find my adventure</span>
            <div className="bg-white rounded-full w-10 h-10 flex justify-center items-center">
              <FiSearch className="text-black" size={20} />
            </div>
          </Button>
        </div>
      </div>
      <BlogPage />
      <ExplorePage />
      <TripPage />
    </div>
  )
}
