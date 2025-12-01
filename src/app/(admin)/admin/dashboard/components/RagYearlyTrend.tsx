'use client'

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface RagYearlyTrendProps {
  title?: string
  data: { label: string; value2023: number; value2022: number }[]
}

export default function RagYearlyTrend({ title = 'Retrieval Accuracy Trend', data }: RagYearlyTrendProps) {
  return (
    <div className="bg-white rounded-3xl py-6 shadow-2xl w-full">
      <div className="flex justify-between items-center pl-9">
        <p className="text-lg font-semibold text-gray-800">{title}</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} className="min-h-[200px]">
          <defs>
            <linearGradient id="color2023" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4b57ff" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#4b57ff" stopOpacity={0.05} />
            </linearGradient>

            <linearGradient id="color2022" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6ed3ff" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#6ed3ff" stopOpacity={0.05} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            padding={{ left: 0, right: 0 }}
            tick={{ fill: '#b0b4c3', fontSize: 12 }}
          />

          <YAxis axisLine={false} tickLine={false} width={0} />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="value2023"
            stroke="#4b57ff"
            strokeWidth={3}
            fill="url(#color2023)"
            dot={{ r: 5 }}
          />

          <Area
            type="monotone"
            dataKey="value2022"
            stroke="#6ed3ff"
            strokeWidth={3}
            fill="url(#color2022)"
            dot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
