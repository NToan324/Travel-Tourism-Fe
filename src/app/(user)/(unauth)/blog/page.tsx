'use client'

import React, { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

import HeroExplore from '@/app/(user)/(unauth)/blog/components/HeroExplore'
import HighlightedPost from '@/app/(user)/(unauth)/blog/components/highlightedPost'
import PaginationCustom from '@/components/main/paginationCustom'
import HeroExploreSkeleton from '@/components/skeleton/HeroExploreSkeleton'
import HighlightedPostSkeleton from '@/components/skeleton/HighlightedPostSkeleton'
import { useGetPlaces } from '@/hooks/usePlace'
import { usePlaceStore } from '@/stores/place.store'

export default function page() {
  const route = useRouter()
  const searchParams = useSearchParams()

  const { data: places, isLoading } = useGetPlaces()
  const setCityId = usePlaceStore((state) => state.setCityId)
  const setCurrentPage = usePlaceStore((state) => state.setCurrentPage)

  const currentPage = usePlaceStore((state) => state.currentPage)
  const limit = usePlaceStore((state) => state.limit)

  useEffect(() => {
    setCityId('')
    setCurrentPage(Number(searchParams.get('page')) || 1)
  }, [])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    route.replace(`/blog?page=${page}&limit=${limit}`, { scroll: false })

    const element = document.getElementById('my-card')
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
      return
    }
  }

  return (
    <div className="overflow-x-hidden">
      <section className="relative min-h-screen text-start flex justify-center w-full gap-16 items-center flex-col">
        {isLoading ? <HeroExploreSkeleton /> : <HeroExplore data={places?.data.docs || []} />}
      </section>
      <section
        id="my-card"
        className="min-h-screen flex flex-col justify-between items-center py-20 px-10 gap-6 bg-white"
      >
        <div className="flex flex-col justify-center items-center gap-2">
          <p className="italic text-sm font-[550]">Lên kế hoạch cho chuyến đi của bạn</p>
          <h3 className="uppercase text-[clamp(1.5rem,2vw,2.25rem)] font-bold text-center">
            <span className="text-blue-800">BÍ KIẾP</span> DU LỊCH HỮU ÍCH
          </h3>
        </div>

        <div className="flex flex-col justify-start items-center gap-2 md:px-[80px] lg:px-[180px] mt-10">
          {isLoading
            ? Array.from({ length: 10 }).map((_, index) => (
                <HighlightedPostSkeleton key={index} isOdd={index % 2 !== 0} />
              ))
            : places?.data.docs.map((place, index) => {
                return <HighlightedPost key={place._id} {...place} isOdd={index % 2 !== 0} />
              })}
        </div>
        <PaginationCustom
          currentPage={currentPage}
          totalPages={places?.data.pagination.totalPages || 1}
          onPageChange={(page) => handlePageChange(page)}
        />
      </section>
    </div>
  )
}
