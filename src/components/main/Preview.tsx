import React from 'react'
import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { IoCalendarOutline, IoTimeOutline } from 'react-icons/io5'
import { PiMoneyWavyLight } from 'react-icons/pi'
import { SlLocationPin } from 'react-icons/sl'

import { cn } from '@/lib/utils'
import { ScheduleData } from '@/types/chat.type'
import { ScheduleResponse } from '@/types/schedule.type'
import { formatDate } from '@/utils/helpers'

interface PreviewProps {
  data: ScheduleData | ScheduleResponse
  className?: string
  ItineraryColumn?: number
}

export default function Preview({ data, className, ItineraryColumn = 2 }: PreviewProps) {
  const imagesPreview: Record<string, string> = {
    'Đà Nẵng': '/images/cau_vang.jpg',
    'Thành phố Hồ Chí Minh': '/images/hochiminh.jpg',
    'Hà Nội': '/images/hanoi.jpg',
  }

  return (
    <div className={cn('bg-white rounded-3xl shadow p-6 overflow-y-auto', className)}>
      <h3 className="font-semibold text-lg mb-4 text-gray-800">Lịch trình chi tiết</h3>

      {/* Cover Image */}
      <div className="relative h-48 w-full bg-gray-100 rounded-2xl mb-5 overflow-hidden">
        <Image
          src={data.trip_cover_image || imagesPreview[data.location] || '/images/default-placeholder.png'}
          alt="Trip Cover"
          fill
          className="object-cover"
        />
      </div>

      {/* Location + Date */}
      <div className="mb-5 space-y-2">
        <div className="flex items-center gap-2 text-gray-600">
          <SlLocationPin />
          <p className="text-sm">{data.location || 'Địa điểm du lịch'}</p>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <IoCalendarOutline />
          <p className="text-sm">
            {data.start_date ? formatDate(new Date(data.start_date)) : 'Start Date'} →{' '}
            {data.end_date ? formatDate(new Date(data.end_date)) : 'End Date'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <IoTimeOutline />
          <p className="text-sm">Hành trình: {data.duration_days} ngày</p>
        </div>
      </div>

      {/* Weather */}
      <div className="mb-6 bg-blue-50 p-4 rounded-2xl">
        <h4 className="font-semibold text-sm text-gray-700 mb-2">Tóm tắt thời tiết</h4>
        <div className="text-sm text-gray-600 flex gap-2">
          <span>🌤 Nhiệt độ trung bình: {data.weather_summary.avg_temp}°C</span>
          <span>•</span>
          <span>{data.weather_summary.condition}</span>
        </div>
        {data.weather_summary.notes && (
          <p className="text-xs text-gray-500 mt-2 italic">Ghi chú: {data.weather_summary.notes}</p>
        )}
      </div>

      {/* Accommodation */}
      <div className="mb-6">
        <h4 className="font-semibold text-base text-gray-700 mb-2">Nơi lưu trú</h4>

        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
          {/* Name */}
          <p className="font-semibold text-gray-800 text-sm">{data.accommodation.name || 'Tên nơi lưu trú'}</p>

          {/* Address */}
          <p className="text-gray-600 text-xs flex items-center gap-1">
            <MapPin size={12} strokeWidth={1} />
            {data.accommodation.address || 'Địa chỉ'}
          </p>

          {/* Price */}
          <p className="text-gray-600 text-xs flex items-center gap-1">
            <PiMoneyWavyLight size={12} />
            {data.accommodation.price_range || 'Khoảng giá'}
          </p>

          {/* Notes */}
          {data.accommodation.notes && (
            <p className="text-[11px] text-gray-500 italic border-l-2 border-blue-300 pl-2 mt-1">
              {data.accommodation.notes}
            </p>
          )}
        </div>
      </div>

      {/* Itinerary */}
      <div className="mb-6">
        <h4 className="font-semibold text-base text-gray-700 mb-2">Các hoạt động trong chuyến đi</h4>

        {data.itinerary.map((day, index) => (
          <div key={index} className="mb-4">
            <p className="font-semibold text-gray-800 mb-2 text-sm">{day.title || 'No Title'}</p>
            <div className={`grid grid-cols-${ItineraryColumn} gap-3`}>
              {day.activities.map((act, i) => (
                <div key={i} className="border rounded-xl p-3 gap-2 flex flex-col justify-start">
                  <div className="flex justify-between items-center gap-2">
                    <p className="text-xs font-bold text-gray-500">{act.type.toUpperCase() || 'Type'}</p>
                    <p className="text-xs text-gray-600 whitespace-nowrap flex items-center gap-1">
                      {act.time_start || 'Ngày bắt đầu'} <IoIosArrowRoundForward /> {act.time_end || 'Ngày kết thúc'}
                    </p>
                  </div>
                  <p className="text-sm">{act.description || 'Mô tả'}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="mb-4">
        <h4 className="font-semibold text-base text-gray-700 mb-2">Lời khuyên</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          {data.tips?.map((tip, i) => (
            <li key={i}>{tip || 'Lời khuyên hữu ích khi du lịch'}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
