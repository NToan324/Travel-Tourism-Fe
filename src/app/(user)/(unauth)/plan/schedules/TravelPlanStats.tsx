'use client'

import React from 'react'

import { Badge } from '@/components/ui/badge'

interface StatCard {
  icon: React.ReactNode
  title: string
  value: string
  change: string
  lastYear: string
}

interface TravelPlanStatsProps {
  stats: StatCard[]
}

export default function TravelPlanStats({ stats }: TravelPlanStatsProps) {
  return (
    <div className="md:flex hidden w-full bg-blue-600 rounded-3xl p-6 flex-col sm:flex-row justify-between items-center text-white gap-6 shadow-lg">
      {stats.map((item, index) => (
        <div
          key={index}
          className="flex flex-1 justify-center items-center gap-4 border-r last:border-none border-white/30 pr-6 last:pr-0"
        >
          {item.icon}
          <div className="flex flex-col">
            <p className="text-sm opacity-80">{item.title}</p>

            <div className="flex items-center gap-2 mt-1">
              <p className="text-xl font-bold">{item.value}</p>
              <Badge className="bg-white text-indigo-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                {item.change}
              </Badge>
            </div>

            <p className="text-xs opacity-80">
              Last year <span className="font-semibold text-white">{item.lastYear}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
