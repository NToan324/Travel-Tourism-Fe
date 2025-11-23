'use client'

import { useState } from 'react'
import Image from 'next/image'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { TbEditCircle } from 'react-icons/tb'

import UpdateDialogTrip from '@/app/(user)/(unauth)/plan/components/UpdateDialogTrip'
import UpcomingTourDetail from '@/app/(user)/(unauth)/plan/overview/UpcomingTourDetail'
import { Button } from '@/components/ui/button'
import { ScheduleResponse } from '@/types/schedule.type'
import { convertStringToDate } from '@/utils/helpers'

export default function UpcomingTourList({ data }: { data: ScheduleResponse[] }) {
  const [selectedTour, setSelectedTour] = useState(0)
  const [editTour, setEditTour] = useState<ScheduleResponse | null>(null)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-3xl shadow p-6">
      {/* Left: Tour list */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Upcoming Tour</h2>
        <div className="space-y-5">
          {data.slice(0, 3).map((tour, index) => (
            <div
              key={tour._id}
              className={`flex items-center justify-between p-3 gap-2 rounded-2xl cursor-pointer transition md:flex-row flex-col ${
                selectedTour === index ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex flex-col md:flex-row items-center gap-4 w-full">
                <div className="md:w-[70px] w-full shrink-0 h-[100px] md:h-[50px] relative overflow-hidden">
                  <Image
                    src={tour.trip_cover_image || '/images/beach.jpg'}
                    alt={tour.location}
                    fill
                    className="rounded-xl object-cover"
                  />
                </div>
                <div className="text-left w-full">
                  <h4 className="font-semibold line-clamp-1">{tour.itinerary.map((item) => item.title).join(' ')}</h4>
                  <div className="flex items-center gap-1">
                    <p className="text-gray-500 text-sm">{convertStringToDate(tour.start_date)}</p>
                    <IoIosArrowRoundForward className="text-gray-500" />
                    <p className="text-gray-500 text-sm">{convertStringToDate(tour.end_date)}</p>
                  </div>
                  <p className="text-gray-400 text-sm">{tour.location}</p>
                </div>
              </div>
              <div className="flex md:justify-end justify-between items-center gap-2 w-full">
                <Button
                  className="rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                  onClick={() => setSelectedTour(index)}
                >
                  Details
                </Button>
                <Button
                  className="rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                  onClick={() => setEditTour(tour)}
                >
                  <TbEditCircle />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <UpcomingTourDetail tour={data[selectedTour]} />
      {editTour && <UpdateDialogTrip open={!!editTour} setOpen={() => setEditTour(null)} data={editTour} />}
    </div>
  )
}
