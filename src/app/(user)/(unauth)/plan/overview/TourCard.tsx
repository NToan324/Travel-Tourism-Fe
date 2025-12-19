'use client'

import Image from 'next/image'
import { Clock } from 'lucide-react'

import Loading from '@/components/main/loading'
import { imagesPreview } from '@/components/main/Preview'
import { Button } from '@/components/ui/button'
import { ScheduleResponse } from '@/types/schedule.type'

interface TourCardProps extends ScheduleResponse {
  handleAddToCalendar: (schedule: ScheduleResponse) => void
  isPending: boolean
  handleViewDetail: () => void
}

export default function TourCard({ ...props }: TourCardProps) {
  return (
    <div key={props._id} className="bg-white rounded-3xl shadow hover:shadow-md transition-all overflow-hidden ">
      <div className="relative h-40 overflow-hidden group cursor-pointer" onClick={() => props.handleViewDetail()}>
        <Image
          src={props.trip_cover_image || imagesPreview[props.location] || '/images/beach.jpg'}
          alt={props.location}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300 "
        />
      </div>

      <div
        className="w-fit max-w-[200px] bg-blue-100 text-blue-600 rounded-r-full mt-4 text-sm 
        border border-l-0 border-blue-600 px-4 py-2"
      >
        {props.location}
      </div>

      <div className="p-5 flex flex-col justify-between items-center gap-4">
        <div className="flex justify-between items-start flex-col gap-2 w-full">
          <h3 className="font-semibold text-sm">{props.location}</h3>
          <p className="text-black/60 line-clamp-2 text-sm">
            {props.itinerary.length > 0
              ? props.itinerary[0].activities.map((activity) => activity.description).join(' ')
              : 'No activities planned yet.'}
          </p>
        </div>

        <div className="flex justify-between items-center gap-2 w-full">
          <div className="flex items-center gap-1">
            <Clock size={16} strokeWidth={0.8} />
            <p className="text-gray-500 text-xs">{props.duration_days} ngày</p>
          </div>
          <Button
            disabled={props.isPending || props.is_schedule_completed}
            className={`${props.is_schedule_completed ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'} text-white rounded-full px-5`}
            onClick={() => props.handleAddToCalendar(props)}
          >
            {props.is_schedule_completed ? 'Đã thêm' : 'Thêm vào lịch'}
            {props.isPending && <Loading />}
          </Button>
        </div>
      </div>
    </div>
  )
}
