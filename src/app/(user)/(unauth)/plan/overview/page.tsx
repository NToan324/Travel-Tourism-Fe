'use client'

import React, { useState } from 'react'
import Image from 'next/image'

import UpdateDialogTrip from '@/app/(user)/(unauth)/plan/components/UpdateDialogTrip'
import FriendsTrip from '@/app/(user)/(unauth)/plan/overview/FriendsTrip'
import TodoPlanCard from '@/app/(user)/(unauth)/plan/overview/TodoPlan'
import TourCard from '@/app/(user)/(unauth)/plan/overview/TourCard'
import UpcomingTourList from '@/app/(user)/(unauth)/plan/overview/UpcomingTourList'
import { TripDetailDialog } from '@/app/(user)/(unauth)/plan/schedules/TripDetailDialog'
import TodoPlanCardSkeleton from '@/components/skeleton/TodoPlanCardSkeleton'
import TourCardSkeleton from '@/components/skeleton/TourCardSkeleton'
import UpcomingTourListSkeleton from '@/components/skeleton/UpcomingTourListSkeleton'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { useAuth } from '@/hooks/useAuth'
import { useGetPlans } from '@/hooks/usePlan'
import { useCreateCalendarEvent, useGetScheduleByUserId } from '@/hooks/useSchedule'
import { ScheduleResponse } from '@/types/schedule.type'
import { convertTripToGoogleEvents } from '@/utils/formatActivityToEvent'

const Overview = () => {
  const [editTour, setEditTour] = useState<ScheduleResponse | null>(null)
  const [detailTour, setDetailTour] = useState<ScheduleResponse | null>(null)
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(null)

  const { data: schedulesByUser, isPending: isPendingSchedulesByUser } = useGetScheduleByUserId()
  const { mutateAsync: googleCalendarAuthenticate } = useAuth().googleCalendarAuthenticate
  const { data: plans, isPending: isPendingPlans } = useGetPlans()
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
      window.location.href = checkHasToken.data.url
    } else {
      createCalendarEvent({ schedule_id: schedule._id, payload: payload })
    }
  }

  return (
    <div className="grid lg:grid-cols-[1fr_300px] grid-cols-1 gap-8 w-full justify-between items-start">
      <div className="flex flex-col gap-8 col-span-1 rounded-3xl overflow-hidden">
        <Carousel className="w-full">
          <CarouselContent className="gap-2">
            {isPendingSchedulesByUser || !schedulesByUser ? (
              Array.from({ length: 3 }).map((_, index) => (
                <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/3 px-4 pb-4">
                  <TourCardSkeleton />
                </CarouselItem>
              ))
            ) : schedulesByUser.data.docs.length > 0 ? (
              schedulesByUser.data.docs.map((tour, index) => (
                <CarouselItem key={tour._id || index} className="basis-full md:basis-1/2 lg:basis-1/3 px-4 pb-4">
                  <TourCard
                    {...tour}
                    handleViewDetail={() => setDetailTour(tour)}
                    handleAddToCalendar={handleAddToCalendar}
                    isPending={isPendingCreateCalendarEvent && selectedSchedule === tour._id}
                  />
                </CarouselItem>
              ))
            ) : (
              <div className="relative w-full h-screen flex-col flex justify-center items-center p-6">
                <Image src={'svg/no-data.svg'} alt="no-data" width={800} height={500} />
                <p className="text-xl text-center">
                  Chưa có kế hoạch nào được tạo. <br /> Vui lòng tạo kế hoạch để xem ở đây!
                </p>
              </div>
            )}
          </CarouselContent>
        </Carousel>

        {isPendingSchedulesByUser || !schedulesByUser ? (
          <UpcomingTourListSkeleton />
        ) : schedulesByUser.data.docs.length > 0 ? (
          <UpcomingTourList data={schedulesByUser.data.docs} setEditTour={setEditTour} />
        ) : null}
      </div>
      <div className="flex flex-col md:flex-row lg:flex-col gap-8 w-full lg:max-w-[300px]">
        {isPendingPlans || !plans ? <TodoPlanCardSkeleton /> : <TodoPlanCard plans={plans.data || []} />}

        <div className="bg-blue-500 text-white rounded-3xl p-6 w-full h-fit text-left">
          <h3 className="font-semibold text-lg mb-2">Chuyến đi tiếp theo</h3>
          <p className="text-sm opacity-90">{schedulesByUser?.data.docs[0]?.location || 'Địa điểm'}</p>
          <div className="mt-4 flex justify-between items-center">
            <div>
              <p className="text-2xl font-bold">{schedulesByUser?.data.docs[0]?.duration_days || 0} ngày</p>
              <p className="text-xs">Còn lại</p>
            </div>
            <Button
              onClick={() => setDetailTour(schedulesByUser?.data.docs[0] || null)}
              className="bg-white text-blue-500 rounded-full hover:bg-gray-100"
            >
              Xem
            </Button>
          </div>
        </div>
        <FriendsTrip />
      </div>
      {editTour && <UpdateDialogTrip open={!!editTour} setOpen={() => setEditTour(null)} data={editTour} />}
      {detailTour && (
        <TripDetailDialog
          open={!!detailTour}
          setOpen={() => setDetailTour(null)}
          data={detailTour}
          coverImage={detailTour.trip_cover_image}
        />
      )}
    </div>
  )
}

export default Overview
