'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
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
import { toastSuccess } from '@/components/main/toastify'
import { Calendar } from '@/components/ui/calendar'
import { CircularProgress } from '@/components/ui/circle-progress'
import { useAuth } from '@/hooks/useAuth'
import useDebounce from '@/hooks/useDebounce'
import { useCreateCalendarEvent, useGetScheduleByUserId } from '@/hooks/useSchedule'
import { useScheduleStore } from '@/stores/schedule.store'
import { ScheduleResponse } from '@/types/schedule.type'
import { convertTripToGoogleEvents } from '@/utils/formatActivityToEvent'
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
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(null)

  const { mutateAsync: googleCalendarAuthenticate } = useAuth().googleCalendarAuthenticate
  const { mutate: createCalendarEvent, isPending: isPendingCreateCalendarEvent } = useCreateCalendarEvent({
    onClose: () => {
      setSelectedSchedule(null)
    },
  })

  const handleAddToCalendar = async (schedule: ScheduleResponse) => {
    const payload = convertTripToGoogleEvents(schedule)
    setSelectedSchedule(schedule._id)
    const checkHasToken = await googleCalendarAuthenticate()
    if (checkHasToken.data?.url) {
      window.open(checkHasToken.data.url)
      createCalendarEvent({ schedule_id: schedule._id, payload: payload })
      toastSuccess('Added to Google Calendar successfully!')
    } else {
      createCalendarEvent({ schedule_id: schedule._id, payload: payload })
    }
  }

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
      title: 'Tổng số chuyến đi',
      value: '12 chuyến đi',
      change: '+8%',
      lastYear: '8 chuyến đi',
    },
    {
      icon: <WiDayCloudy size={40} />,
      title: 'Số ngày du lịch',
      value: '34 ngày',
      change: '+12%',
      lastYear: '30 ngày',
    },
    {
      icon: <TbCurrentLocation size={40} />,
      title: 'Khách sạn đã đặt',
      value: '18 chỗ ở',
      change: '+5%',
      lastYear: '16 chỗ ở',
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
            <h1 className="text-2xl font-semibold text-gray-800">Khám phá các chuyến đi đã lên kế hoạch</h1>
          </div>

          <TravelPlanStats stats={planStats} />

          <div id="my-card" className="flex flex-col gap-6">
            <div className="flex justify-between items-center gap-4">
              <h3 className="md:block hidden text-lg font-bold">Tất cả lịch trình</h3>
              <Search
                placeholder="Tìm kiếm chuyến đi của bạn"
                value={search}
                onChange={setSearch}
                isLoading={isFetchingGetSchedules && search.length > 2}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {isPendingGetSchedules || !schedules ? (
                Array.from({ length: 3 }).map((_, index) => <TripCardSkeleton key={index} />)
              ) : schedules.data.docs.length > 0 ? (
                schedules.data.docs.map((trip) => (
                  <TripCard
                    key={trip._id}
                    data={trip}
                    handleViewTrip={(trip) => setSelectedViewTrip(trip)}
                    handleEditTrip={(trip) => setSelectedEditTrip(trip)}
                    handleAddToCalendar={handleAddToCalendar}
                    isPending={isPendingCreateCalendarEvent && selectedSchedule === trip._id}
                  />
                ))
              ) : (
                <div className="relative w-full h-screen col-span-full flex-col flex justify-center items-center p-6">
                  <Image src={'/svg/no-data.svg'} alt="no-data" width={600} height={300} />
                  <p className="text-xl text-center">
                    Chưa có kế hoạch nào được tạo. <br /> Vui lòng tạo kế hoạch để xem ở đây!
                  </p>
                </div>
              )}
            </div>
          </div>
          <PaginationCustom
            currentPage={currentPage}
            totalPages={schedules?.data.pagination.totalPages || 1}
            onPageChange={(page) => handlePageChange(page)}
          />
        </div>

        <aside className="w-[300px] bg-white rounded-3xl shadow p-6 flex-col gap-6 lg:flex hidden">
          <div className="relative bg-blue-500 flex flex-col items-center justify-center gap-2 p-4 border rounded-xl shadow-sm">
            <p className="text-lg font-bold text-white text-center">Các chuyến đi đã lên kế hoạch</p>
            <CircularProgress
              value={progress}
              size={200}
              strokeWidth={20}
              currentValue={schedules?.data.docs.filter((item) => item.is_schedule_completed).length || 0}
              totalValue={schedules?.data.pagination.totalDocs || 0}
              showLabel
              labelClassName="text-xl flex flex-col font-bold text-white"
              renderLabel={(progress) => `${progress}%`}
              labelTitle="Total Trip"
              className="stroke-blue-300"
              progressClassName="stroke-white"
            />
            <p className="text-sm text-white text-center">
              Bạn đã thêm {schedules?.data.docs.filter((item) => item.is_schedule_completed).length} chuyến đi trong
              tổng số {schedules?.data.pagination.totalDocs || 0} chuyến đi được lên kế hoạch.
            </p>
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
