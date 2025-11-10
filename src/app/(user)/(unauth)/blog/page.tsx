import React from 'react'
import Image from 'next/image'

import HighlightedPost from '@/app/(user)/(unauth)/blog/components/highlightedPost'
import { Button } from '@/components/ui/button'

export default function page() {
  return (
    <div className="overflow-x-hidden">
      <div
        style={{
          backgroundImage: 'url(/images/backdrop-nature.jpg)',
          backgroundSize: 'cover',
        }}
        className="relative min-h-screen text-center flex justify-start bg-white gap-16 items-center flex-col"
      >
        <div className="flex relative flex-col justify-start mt-[140px] items-start gap-4">
          <h1 className="font-bold text-center text-[200px] text-white uppercase bg-clip-text">
            <span className="relative z-20">N</span>
            <span className="outline-text">a</span>tu<span className="outline-text z-20 relative">r</span>e
          </h1>
          <div className="flex flex-col justify-start items-center w-full gap-4 absolute -bottom-14">
            <Button className="bg-white rounded-full z-20 shadow-black shadow-2xl hover:bg-white/90 font-[550] px-8 h-12 text-black">
              Explore More
            </Button>
          </div>
        </div>
        {/* <div className="absolute inset-0 h-[200px] bg-gradient-to-b from-black/70 z-10 to-transparent"></div> */}
        <div className="w-full h-full absolute -bottom-0 left-0">
          <Image
            src="/images/young-happy-person.png"
            alt="Young Happy Person"
            fill
            objectFit="cover"
            className="absolute"
          />
        </div>
        <Image
          src="/svg/cloudy.svg"
          alt="Cloudy"
          width={450}
          height={400}
          objectFit="cover"
          className="absolute -bottom-10 left-0 opacity-60 cloudy-animation"
        />
        <Image
          src="/svg/cloudy.svg"
          alt="Cloudy"
          width={500}
          height={400}
          objectFit="cover"
          className="absolute top-[140px] right-[100px] rotate-180 cloudy-animation"
        />
        <Image
          src="/svg/cloudy_2.svg"
          alt="Cloudy"
          width={500}
          height={400}
          objectFit="cover"
          className="absolute top-0 left-0 rotate-180 cloudy-animation"
        />
        <div className="w-full h-15 absolute top-0">
          <Image
            src="/images/ink.png"
            alt="Cloudy"
            fill
            objectFit="cover"
            className="absolute inset-0 -scale-100 scale-x-150"
          />
        </div>
        <div className="w-full h-15 absolute bottom-0">
          <Image src="/images/ink.png" alt="Cloudy" fill objectFit="cover" className="absolute inset-0 scale-x-150" />
        </div>
      </div>
      <HighlightedPost />
    </div>
  )
}
