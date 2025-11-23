'use client'

import { IoBedOutline, IoRestaurantOutline } from 'react-icons/io5'
import { MdOutlineFestival, MdOutlineTravelExplore } from 'react-icons/md'

import { BlogSection } from '@/app/(user)/(unauth)/home/components/BlogSection'
import { ExploreSection } from '@/app/(user)/(unauth)/home/components/ExploreSection'
import { HeroSection } from '@/app/(user)/(unauth)/home/components/HeroSection'
import { TripSection } from '@/app/(user)/(unauth)/home/components/TripSection'

export default function Page() {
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
    <div className="h-full w-full">
      <HeroSection />
      <BlogSection />
      <ExploreSection exploreInfo={exploreInfo} />
      <TripSection />
    </div>
  )
}
