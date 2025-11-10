import React from 'react'
import Image from 'next/image'
import { IoIosArrowRoundUp } from 'react-icons/io'

import { Button } from '@/components/ui/button'

export const DestinationCard = ({
  title,
  description,
  image,
  isNotEqualHeight,
  index,
}: {
  title: string
  description: string
  image: string
  isNotEqualHeight?: boolean
  index: number
}) => {
  return (
    <div
      className={`relative flex ${isNotEqualHeight ? (index === 0 ? 'h-[500px]' : 'h-[300px]') : 'h-[400px]'} rounded-4xl overflow-hidden group`}
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <Button className="bg-white h-12 rounded-full font-semibold px-4 absolute right-4 top-4 text-black">
        <IoIosArrowRoundUp className="rotate-45 size-7" />
      </Button>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      <div className="absolute bottom-0 p-6 text-white">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-sm opacity-90 overflow-hidden transition-all duration-300 max-h-[2.5rem] group-hover:max-h-[10rem]">
          {description}
        </p>
      </div>
    </div>
  )
}

export default function BlogPage() {
  const destinations = [
    {
      title: 'Biển Nha Trang, Khánh Hòa',
      description:
        'Thưởng thức vẻ đẹp trong xanh của biển Nha Trang, nơi nổi tiếng với bờ cát trắng mịn và những hoạt động thể thao dưới nước sôi động.',
      image: '/images/beach.jpg',
    },
    {
      title: 'Cầu Rồng, Đà Nẵng',
      description:
        'Chiêm ngưỡng biểu tượng hiện đại của Đà Nẵng – Cầu Rồng, nơi ánh sáng và hơi nước kết hợp tạo nên khung cảnh lung linh mỗi cuối tuần.',
      image: '/images/bridge_danang.jpg',
    },
    {
      title: 'Sông Nho Quế, Hà Giang',
      description:
        'Khám phá vẻ đẹp hùng vĩ của Sông Nho Quế uốn lượn giữa hẻm Tu Sản – nơi được mệnh danh là kỳ quan giữa đại ngàn Đông Bắc.',
      image: '/images/song_nho_que.jpg',
    },
    {
      title: 'Đường Sắt Trên Cao, Hà Nội',
      description:
        'Khám phá nét hiện đại của thủ đô Hà Nội qua hình ảnh tuyến đường sắt trên cao – biểu tượng cho sự phát triển và năng động của thành phố.',
      image: '/images/duong_sat.jpg',
    },
    {
      title: 'Thành Phố Hồ Chí Minh',
      description:
        'Thành phố năng động bậc nhất Việt Nam, nơi hòa quyện giữa nét cổ kính và hiện đại, cùng đời sống sôi động về đêm.',
      image: '/images/hochiminh.jpg',
    },
    {
      title: 'Người Dân Miền Tây',
      description:
        'Trải nghiệm sự chân thành và hiếu khách của con người miền Tây – vùng đất sông nước với những chợ nổi và vườn cây trĩu quả.',
      image: '/images/nguoi_dan.jpg',
    },
  ]

  return (
    <section className="min-h-screen flex flex-col justify-between items-center py-20 px-10 bg-white">
      <div className="flex flex-col justify-center items-center gap-4 p-20">
        <div className="relative w-full flex flex-col justify-center items-center">
          <h2 className="text-5xl font-[550]">Featured Destinations</h2>
          <p className="text-[200px] uppercase text-black/5 absolute font-bold tracking-wider">destination</p>
        </div>
        <p className="mt-14 max-w-3/5 text-center text-black">
          Handpicked travel experiences to the most iconic, breathtaking, and exciting locations. Choose your next
          adventure and start making memories today.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-10 w-[80%]">
        <div className="flex flex-col gap-6">
          {destinations.slice(0, 2).map((item, index) => {
            return (
              <DestinationCard
                key={index}
                index={index}
                title={item.title}
                description={item.description}
                image={item.image}
              />
            )
          })}
        </div>
        <div className="flex flex-col gap-6">
          {destinations.slice(2, 4).map((item, index) => {
            return (
              <DestinationCard
                key={index}
                index={index}
                title={item.title}
                description={item.description}
                image={item.image}
                isNotEqualHeight={true}
              />
            )
          })}
        </div>
        <div className="flex flex-col gap-6">
          {destinations.slice(4, 6).map((item, index) => {
            return (
              <DestinationCard
                key={index}
                index={index}
                title={item.title}
                description={item.description}
                image={item.image}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
