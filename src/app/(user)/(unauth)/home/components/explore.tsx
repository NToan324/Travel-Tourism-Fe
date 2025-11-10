import React from 'react'
import Image from 'next/image'
import { IoBedOutline, IoRestaurantOutline } from 'react-icons/io5'
import { MdOutlineFestival, MdOutlineTravelExplore } from 'react-icons/md'

export const FeatureCard = ({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: React.ReactNode
  isImage?: boolean
}) => {
  return (
    <div className="flex flex-col items-start gap-4 bg-blue-50 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 text-white flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1 leading-relaxed line-clamp-2">{description}</p>
      </div>
    </div>
  )
}

export const ImageCard = ({ src, alt, height }: { src: string; alt: string; height?: number }) => {
  return (
    <div
      className={`${height ? `h-[${height}px]` : 'h-full'} group w-full relative rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300`}
    >
      <Image
        src={src}
        alt={alt}
        layout="fill"
        objectFit="cover"
        className="group-hover:scale-105 duration-300 transition-all"
      />
    </div>
  )
}

export default function ExplorePage() {
  const exploreInfo = [
    {
      title: 'Khám Phá Việt Nam',
      description:
        'Từ núi rừng hùng vĩ đến những bãi biển trong xanh, hành trình khám phá Việt Nam mang đến cho bạn trải nghiệm thiên nhiên và văn hóa đa dạng.',
      icon: <MdOutlineTravelExplore />,
    },
    {
      title: 'Ẩm Thực Địa Phương',
      description:
        'Thưởng thức tinh hoa ẩm thực Việt Nam – từ Phở Hà Nội, Bánh Mì Sài Gòn đến Mì Quảng Đà Nẵng, mỗi món ăn là một hương vị khó quên.',
      icon: <IoRestaurantOutline />,
    },
    {
      title: 'Lễ Hội & Văn Hóa',
      description:
        'Đắm chìm trong không khí rộn ràng của các lễ hội truyền thống như Tết Nguyên Đán, Lễ Hội Chùa Hương và nhiều sự kiện văn hóa độc đáo khác.',
      icon: <MdOutlineFestival />,
    },
    {
      title: 'Nơi Lưu Trú',
      description:
        'Từ homestay mộc mạc đến resort cao cấp, bạn có thể dễ dàng chọn nơi nghỉ ngơi phù hợp cho hành trình của mình.',
      icon: <IoBedOutline />,
    },
  ]

  return (
    <section className="min-h-screen flex flex-col justify-between items-center py-20 px-10 bg-white">
      <div className="flex flex-col justify-center items-center gap-4 p-20">
        <div className="relative w-full flex flex-col justify-center items-center">
          <h2 className="text-5xl">Discover New Horizons</h2>
          <p className="text-[200px] uppercase text-black/5 absolute font-bold">EXPLORE</p>
        </div>
        <p className="mt-14 max-w-3/5 text-center text-black">
          Embark on unforgettable journeys across the world. Explore breathtaking destinations, immerse yourself in
          vibrant cultures, and create memories that last a lifetime.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-10 w-[80%]">
        <div className="flex flex-col justify-between items-center gap-6">
          {exploreInfo.slice(0, 2).map((info, index) => {
            return <FeatureCard key={index} title={info.title} description={info.description} icon={info.icon} />
          })}
          <ImageCard src="/images/cau_vang.jpg" alt="Cầu Vàng" height={200} />
        </div>
        <ImageCard src="/images/traveler.jpg" alt="Cầu Vàng" />
        <div className="flex flex-col justify-between items-center gap-6">
          <ImageCard src="/images/festival.jpg" alt="Cầu Vàng" height={200} />
          {exploreInfo.slice(2, 4).map((info, index) => {
            return <FeatureCard key={index} title={info.title} description={info.description} icon={info.icon} />
          })}
        </div>
      </div>
    </section>
  )
}
