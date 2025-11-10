'use client'

import Image from 'next/image'
import { Calendar, Clock } from 'lucide-react'

export default function UpcomingTourDetail({ tour }: { tour: any }) {
  if (!tour) return null

  return (
    <div className="bg-[var(--color-blue-sky)] rounded-3xl p-6 h-fit">
      <h3 className="font-semibold mb-2 text-gray-800">About</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{tour.about}</p>

      {/* Stats */}
      <div className="flex justify-between mb-5 text-sm text-gray-700">
        <div className="text-center">
          <p className="font-semibold text-lg">{tour.stats.mountains}</p>
          <p>Mountains</p>
        </div>
        <div className="text-center">
          <p className="font-semibold text-lg">{tour.stats.parks}</p>
          <p>Parks</p>
        </div>
        <div className="text-center">
          <p className="font-semibold text-lg">{tour.stats.galleries}</p>
          <p>Galleries</p>
        </div>
      </div>

      {/* Date & Duration */}
      <div className="flex items-center justify-between text-gray-600 text-sm mb-5">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-blue-500" />
          <span>{tour.dateRange}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-blue-500" />
          <span>{tour.duration}</span>
        </div>
      </div>

      {/* Recommended */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3 text-sm">Highly Recommended</h4>
        <div className="space-y-3">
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
        </div>
      </div>
    </div>
  )
}
