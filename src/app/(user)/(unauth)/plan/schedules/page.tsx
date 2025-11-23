'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { BiTrip } from 'react-icons/bi'
import { TbCurrentLocation } from 'react-icons/tb'
import { WiDayCloudy } from 'react-icons/wi'

import UpdateDialogTrip from '@/app/(user)/(unauth)/plan/components/UpdateDialogTrip'
import TravelPlanStats from '@/app/(user)/(unauth)/plan/schedules/TravelPlanStats'
import TripCard from '@/app/(user)/(unauth)/plan/schedules/TripCard'
import TripCardSkeleton from '@/app/(user)/(unauth)/plan/schedules/TripCardSkeleton'
import { TripDetailDialog } from '@/app/(user)/(unauth)/plan/schedules/TripDetailDialog'
import { PlanLayout } from '@/components/layout/plan'
import PaginationCustom from '@/components/main/paginationCustom'
import Search from '@/components/main/search'
import { Calendar } from '@/components/ui/calendar'
import { CircularProgress } from '@/components/ui/circle-progress'
import useDebounce from '@/hooks/useDebounce'
import { useGetScheduleByUserId } from '@/hooks/useSchedule'
import { useScheduleStore } from '@/stores/schedule.store'
import { ScheduleResponse } from '@/types/schedule.type'
import { formatDateTime } from '@/utils/helpers'

export default function ScheduleListPage() {
  const [selectedViewTrip, setSelectedViewTrip] = useState<ScheduleResponse | null>(null)
  const [selectedEditTrip, setSelectedEditTrip] = useState<ScheduleResponse | null>(null)

  const fromDate = useScheduleStore((state) => state.from_date)
  const toDate = useScheduleStore((state) => state.to_date)

  const [selectFromDate, setSelectFromDate] = useState<Date>(new Date(fromDate))
  const [selectToDate, setSelectToDate] = useState<Date>(new Date(toDate))

  const router = useRouter()
  const searchParams = useSearchParams()
  const progress = 75
  const currentPage = useScheduleStore((state) => state.currentPage)
  const limit = useScheduleStore((state) => state.limit)
  const {
    data: schedules,
    isPending: isPendingGetSchedules,
    isFetching: isFetchingGetSchedules,
  } = useGetScheduleByUserId()
  const [search, setSearch] = useState('')
  const debounce = useDebounce({ value: search, number: 500 })

  useEffect(() => {
    if (debounce.length > 2) {
      useScheduleStore.getState().setSearch(debounce)
    } else {
      useScheduleStore.getState().setSearch('')
    }
  }, [search, debounce])

  useEffect(() => {
    const page = searchParams.get('page')
    const limit = searchParams.get('limit')
    if (page || limit) {
      useScheduleStore.getState().setCurrentPage(Number(page) || 1)
      useScheduleStore.getState().setLimit(Number(limit) || 9)
      router.replace(`/plan/schedules?page=${page}&limit=${limit}`)
    }

    if (!page && !limit) {
      router.replace(`/plan/schedules?page=1&limit=9`)
    }
  }, [])

  const planStats = [
    {
      icon: <BiTrip size={40} />,
      title: 'Total Trips Planned',
      value: '12 trips',
      change: '+8%',
      lastYear: '8 trips',
    },
    {
      icon: <WiDayCloudy size={40} />,
      title: 'Days Traveled',
      value: '34 days',
      change: '+12%',
      lastYear: '30 days',
    },
    {
      icon: <TbCurrentLocation size={40} />,
      title: 'Hotels Booked',
      value: '18 stays',
      change: '+5%',
      lastYear: '16 stays',
    },
  ]

  const handlePageChange = (page: number) => {
    useScheduleStore.getState().setCurrentPage(page)
    router.push(`/plan/schedules?page=${page}&limit=${limit}`, { scroll: false })
    const element = document.getElementById('my-card')
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 20
      window.scrollTo({ top: y, behavior: 'smooth' })
      return
    }
  }

  return (
    <PlanLayout>
      <div className="min-h-screen flex gap-6 w-full">
        <div className="flex-1 space-y-6 bg-white rounded-3xl p-6">
          <div className="flex justify-between gap-4 items-start">
            <h1 className="text-2xl font-semibold text-gray-800">Explore Your Planned Trips</h1>
          </div>

          <TravelPlanStats stats={planStats} />

          <div id="my-card" className="flex flex-col gap-6">
            <div className="flex justify-between items-center gap-4">
              <h3 className="md:block hidden text-lg font-bold">All schedules</h3>
              <Search
                placeholder="Search Your Trip"
                value={search}
                onChange={setSearch}
                isLoading={isFetchingGetSchedules && search.length > 2}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {isPendingGetSchedules || !schedules
                ? Array.from({ length: 3 }).map((_, index) => <TripCardSkeleton key={index} />)
                : schedules.data.docs.map((trip) => (
                    <TripCard
                      key={trip._id}
                      data={trip}
                      handleViewTrip={(trip) => setSelectedViewTrip(trip)}
                      handleEditTrip={(trip) => setSelectedEditTrip(trip)}
                    />
                  ))}
            </div>
          </div>
          <PaginationCustom
            currentPage={currentPage}
            totalPages={schedules?.data.pagination.totalPages || 1}
            onPageChange={(page) => handlePageChange(page)}
          />
        </div>

        <aside className="w-[350px] bg-white rounded-3xl shadow p-6 flex-col gap-6 lg:flex hidden">
          <div className="relative bg-blue-500 flex flex-col items-center justify-center gap-2 p-4 border rounded-xl shadow-sm">
            <p className="text-lg font-bold text-white">Total Trips Planned</p>
            <CircularProgress
              value={progress}
              size={200}
              strokeWidth={20}
              showLabel
              labelClassName="text-xl flex flex-col font-bold text-white"
              renderLabel={(progress) => `${progress}%`}
              labelTitle="Total Trip"
              className="stroke-blue-300"
              progressClassName="stroke-white"
            />
            <p className="text-sm text-white text-center">Your full summary of planned trips this year</p>
          </div>
          <div className="">
            <Calendar
              mode="range"
              selected={{
                from: selectFromDate,
                to: selectToDate,
              }}
              onSelect={(value) => {
                if (value?.from) {
                  setSelectFromDate(value.from)
                  useScheduleStore.getState().setFromDate(formatDateTime(value.from))
                }
                if (value?.to) {
                  setSelectToDate(value.to)
                  useScheduleStore.getState().setToDate(formatDateTime(value.to))
                }
              }}
              className="rounded-md border shadow-sm w-full"
              captionLayout="dropdown"
            />
          </div>
        </aside>
        {selectedViewTrip && (
          <TripDetailDialog
            open={!!selectedViewTrip}
            setOpen={() => setSelectedViewTrip(null)}
            data={selectedViewTrip}
          />
        )}
        {selectedEditTrip && (
          <UpdateDialogTrip
            open={!!selectedEditTrip}
            setOpen={() => setSelectedEditTrip(null)}
            data={selectedEditTrip}
          />
        )}
      </div>
    </PlanLayout>
  )
}
