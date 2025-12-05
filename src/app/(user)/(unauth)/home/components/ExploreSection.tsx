'use client'

import { FeatureCard } from '@/app/(user)/(unauth)/home/components/FeatureCard'
import { ImageCard } from '@/app/(user)/(unauth)/home/components/ImageCard'

interface ExploreSectionProps {
  exploreInfo: {
    title: string
    description: string
    icon: React.ReactNode
  }[]
}

export const ExploreSection = ({ exploreInfo }: ExploreSectionProps) => {
  return (
    <section className="min-h-screen flex flex-col justify-between items-center gap-10 py-10 md:py-20 px-10 bg-white">
      <div className="flex flex-col justify-center items-center gap-4 md:px-20">
        <div className="relative w-full flex flex-col justify-center items-center">
          <h2 className="text-[clamp(1.5rem,5vw,3rem)] text-center font-[550]">Khám phá những nơi bạn chưa từng đến</h2>
          <p className="text-[clamp(3rem,10vw,12.5rem)] uppercase text-black/5 absolute font-bold tracking-wider">
            Địa Điểm
          </p>
        </div>
        <p className="mt-7 md:mt-14 w-full md:max-w-3/5 text-center text-black">
          Hãy để chúng tôi dẫn bạn đến những điểm đến tuyệt vời mà bạn chưa từng khám phá trước đây, mở rộng chân trời
          và tầm nhìn của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:p-10 w-full md:w-[80%]">
        <div className="flex flex-col justify-between items-center gap-6">
          {exploreInfo.slice(0, 2).map((info, index) => (
            <FeatureCard key={index} {...info} />
          ))}
          <ImageCard src="/images/cau_vang.jpg" alt="Cầu Vàng" height={200} />
        </div>

        <ImageCard src="/images/traveler.jpg" alt="Traveler" />

        <div className="flex flex-col justify-between items-center gap-6">
          <ImageCard src="/images/festival.jpg" alt="Festival" height={200} />
          {exploreInfo.slice(2, 4).map((info, index) => (
            <FeatureCard key={index} {...info} />
          ))}
        </div>
      </div>
    </section>
  )
}
