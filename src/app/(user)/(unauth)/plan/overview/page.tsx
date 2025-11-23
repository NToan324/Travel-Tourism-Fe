import React, { useEffect, useState } from 'react'

import FriendsTrip from '@/app/(user)/(unauth)/plan/overview/FriendsTrip'
import TodoPlanCard from '@/app/(user)/(unauth)/plan/overview/TodoPlan'
import TourCard from '@/app/(user)/(unauth)/plan/overview/TourCard'
import UpcomingTourList from '@/app/(user)/(unauth)/plan/overview/UpcomingTourList'
import TourCardSkeleton from '@/components/skeleton/TourCardSkeleton'
import UpcomingTourListSkeleton from '@/components/skeleton/UpcomingTourListSkeleton'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { useGetScheduleByUserId, useGetSchedules } from '@/hooks/useSchedule'

const Overview = () => {
  const { data: schedules, isPending: isPendingSchedules } = useGetSchedules()
  const { data: schedulesByUser, isPending: isPendingSchedulesByUser } = useGetScheduleByUserId()
  const [api, setApi] = useState<CarouselApi>()
  const [count, setCount] = useState(4)
  const [current, setCurrent] = useState(1)

  useEffect(() => {
    if (!api) return
    setCount(schedules?.data.docs.length || 0)
    setCurrent(api.selectedScrollSnap() + 1)
    api.on('select', () => setCurrent(api.selectedScrollSnap() + 1))
  }, [api, schedules])

  console.log('Schedule by user', schedulesByUser)

  return (
    <div className="grid lg:grid-cols-[1fr_300px] grid-cols-1 gap-8 w-full justify-between items-start">
      <div className="flex flex-col gap-8 col-span-1 overflow-hidden">
        <Carousel className="w-full" setApi={setApi}>
          <CarouselContent className="gap-2">
            {isPendingSchedules || !schedules
              ? Array.from({ length: 3 }).map((_, index) => (
                  <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/3 px-4 pb-4">
                    <TourCardSkeleton />
                  </CarouselItem>
                ))
              : schedules.data.docs.map((tour, index) => (
                  <CarouselItem key={tour._id || index} className="basis-full md:basis-1/2 lg:basis-1/3 px-4 pb-4">
                    <TourCard {...tour} />
                  </CarouselItem>
                ))}
          </CarouselContent>
        </Carousel>

        {/* Upcoming tours */}
        {isPendingSchedulesByUser || !schedulesByUser ? (
          <UpcomingTourListSkeleton />
        ) : (
          <UpcomingTourList data={schedulesByUser.data.docs} />
        )}
      </div>

      <div className="flex flex-col md:flex-row lg:flex-col gap-8 w-full lg:max-w-[300px]">
        <TodoPlanCard />
        <div className="bg-blue-500 text-white rounded-3xl p-6 w-full h-fit text-left">
          <h3 className="font-semibold text-lg mb-2">Your Next Trip</h3>
          <p className="text-sm opacity-90">Rome, Italy</p>
          <div className="mt-4 flex justify-between items-center">
            <div>
              <p className="text-2xl font-bold">3 Days</p>
              <p className="text-xs">Left</p>
            </div>
            <Button className="bg-white text-blue-500 rounded-full hover:bg-gray-100">View</Button>
          </div>
        </div>
        <FriendsTrip />
      </div>
    </div>
  )
}

export default Overview
