'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import HeaderTitleAdmin from '@admin/admin/(components)/Header'
import TouristPlaceTable from '@admin/admin/posts/components/TouristPlaceTable'

import PaginationCustom from '@/components/main/paginationCustom'
import { useGetPlaces } from '@/hooks/usePlace'
import { usePlaceStore } from '@/stores/place.store'

const page = () => {
  const { data: places, isPending } = useGetPlaces()
  const page = usePlaceStore((state) => state.currentPage)
  const limit = usePlaceStore((state) => state.limit)
  const setPage = usePlaceStore((state) => state.setCurrentPage)
  const router = useRouter()

  const handleChangePage = (page: number) => {
    setPage(page)
    router.replace(`/admin/posts?page=${page}&limit=${limit}`, { scroll: false })
  }

  return (
    <div className="space-y-8">
      <HeaderTitleAdmin title="Quản lý bài viết" subTitle={`${places?.data.pagination.totalDocs || 0} bài viết`} />
      <TouristPlaceTable data={places?.data.docs} isPending={isPending} onSelect={() => {}} onCreate={() => {}} />
      <PaginationCustom
        totalPages={places?.data.pagination.totalPages || 1}
        currentPage={page}
        onPageChange={handleChangePage}
        className="mb-4"
      />
    </div>
  )
}

export default page
