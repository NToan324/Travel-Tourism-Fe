'use client'

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface RagBarTrendProps {
  title?: string
  data: { label: string; value: number }[]
}

export default function RagBarTrend({ title = 'RAG Activity', data }: RagBarTrendProps) {
  return (
    <div className="bg-white rounded-3xl pt-6 shadow-2xl">
      <div className="flex justify-start items-center pl-9">
        <p className="text-lg font-semibold text-gray-700">{title}</p>
      </div>

      <ResponsiveContainer height={200} className="pr-4">
        <BarChart data={data} className="min-h-[200px]" barSize={20} barGap={20} margin={{ top: 30 }}>
          <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#b0b4c3', fontSize: 12 }} />

          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#b0b4c3', fontSize: 12 }} />

          <Tooltip cursor={{ fill: 'transparent' }} />

          <Bar dataKey="value" fill="#4b57ff" radius={[20, 20, 20, 20]} barSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
