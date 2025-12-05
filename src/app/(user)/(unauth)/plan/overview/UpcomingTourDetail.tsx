'use client'

import { Calendar, Clock, MapPin } from 'lucide-react'
import { PiMoneyWavyLight } from 'react-icons/pi'

import { ScheduleResponse } from '@/types/schedule.type'
import { convertStringToDate } from '@/utils/helpers'

export default function UpcomingTourDetail({ tour }: { tour: ScheduleResponse }) {
  if (!tour) return null

  return (
    <div className="bg-[var(--color-blue-sky)] rounded-3xl p-6 h-fit">
      <h3 className="font-semibold mb-2 text-gray-800">Tổng quan chuyến đi</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{tour.itinerary.map((item) => item.title).join(' ')}</p>

      {/* Stats */}
      <div className="flex justify-between mb-5 text-sm text-gray-700">
        <div className="text-center">
          <p className="font-semibold text-lg">{tour.itinerary.length}</p>
          <p>Lịch trình</p>
        </div>
        <div className="text-center">
          <p className="font-semibold text-lg">{tour.tips.length}</p>
          <p>Lời khuyên</p>
        </div>
        <div className="text-center">
          <p className="font-semibold text-lg">
            {tour.itinerary.reduce((total, item) => total + (item.activities ? item.activities.length : 0), 0)}
          </p>
          <p>Hoạt động</p>
        </div>
      </div>

      {/* Date & Duration */}
      <div className="flex items-center justify-between text-gray-600 text-sm mb-5">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-blue-500" />
          <span>{convertStringToDate(tour.start_date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-blue-500" />
          <span>{convertStringToDate(tour.end_date)}</span>
        </div>
      </div>

      {/* Recommended */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3 text-sm">Nơi lưu trú</h4>
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
          {/* Name */}
          <p className="font-semibold text-gray-800 text-sm">{tour.accommodation.name || 'Khách sạn'}</p>

          {/* Address */}
          <p className="text-gray-600 text-xs flex items-center gap-2">
            <MapPin size={14} strokeWidth={1.2} />
            {tour.accommodation.address}
          </p>

          {/* Price */}
          <p className="text-gray-600 text-xs flex items-center gap-2">
            <PiMoneyWavyLight size={14} />
            {`${tour.accommodation.price_range}`}
          </p>

          {/* Notes */}
          {tour.accommodation.notes && (
            <p className="text-[11px] text-gray-500 italic border-l-2 border-blue-300 pl-3">
              {tour.accommodation.notes}
            </p>
          )}
        </div>
        {/* <div className="space-y-3">
          {tour.recommended.map((item: any, i: number) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-[60px] h-[40px] relative overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="rounded-xl object-cover" />
              </div>
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">{item.type}</p>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  )
}
