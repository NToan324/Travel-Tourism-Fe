'use client'

import { DestinationCard } from '@/app/(user)/(unauth)/home/components/DestinationCard'
import { DestinationCardSkeleton } from '@/components/skeleton/DestinationCardSkeleton'
import { useGetDestinationPlaces } from '@/hooks/usePlace'

export const BlogSection = () => {
  const { data, isLoading, isPending } = useGetDestinationPlaces()

  const layout = [
    { start: 0, end: 2, isNotEqualHeight: false },
    { start: 2, end: 4, isNotEqualHeight: true },
    { start: 4, end: 6, isNotEqualHeight: false },
  ]

  return (
    <section className="min-h-screen flex flex-col gap-10 justify-between items-center py-10 md:py-20 px-10 bg-white">
      <div className="flex flex-col justify-center items-center gap-4 md:px-20">
        <div className="relative w-full flex flex-col justify-center items-center">
          <h2 className="text-[clamp(1.5rem,5vw,3rem)] text-center font-[550]">
            Khám phá các điểm đến hàng đầu thế giới
          </h2>
          <p className="text-[clamp(3rem,10vw,12.5rem)] uppercase text-black/5 absolute font-bold tracking-wider">
            Điểm đến
          </p>
        </div>
        <p className="mt-7 md:mt-14 w-full md:max-w-3/5 text-center text-black">
          Những trải nghiệm du lịch được chọn lọc kỹ lưỡng đến những địa điểm mang tính biểu tượng, ngoạn mục và thú vị
          nhất.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:p-10 w-full md:w-[80%]">
        {layout.map((col, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-6">
            {isLoading || isPending ? (
              <>
                <DestinationCardSkeleton index={0} isNotEqualHeight={col.isNotEqualHeight} />
                <DestinationCardSkeleton index={1} isNotEqualHeight={col.isNotEqualHeight} />
              </>
            ) : (
              data?.data.docs
                .slice(col.start, col.end)
                .map((item, index) => (
                  <DestinationCard key={index} index={index} isNotEqualHeight={col.isNotEqualHeight} {...item} />
                ))
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
