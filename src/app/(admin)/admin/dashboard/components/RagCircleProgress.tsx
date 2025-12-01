'use client'

import { PolarAngleAxis, RadialBar, RadialBarChart } from 'recharts'

interface RagCircleProgressProps {
  title: string
  indexed: number // đã vector hóa
  pending: number // chưa xử lý
}

export default function RagCircleProgress({ title, indexed, pending }: RagCircleProgressProps) {
  const total = indexed + pending
  const percentIndexed = Math.round((indexed / total) * 100)
  const percentPending = 100 - percentIndexed

  const data = [
    {
      name: 'Indexed',
      value: percentIndexed,
      fill: '#0022ff',
    },
    {
      name: 'Pending',
      value: percentPending,
      fill: '#4edac6',
    },
  ]

  return (
    <div className="space-y-4 rounded-3xl pt-6 bg-white shadow-2xl">
      <div className="flex justify-start items-center pl-9">
        <p className="text-lg font-semibold text-gray-700">{title}</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center justify-center relative">
          <RadialBarChart
            width={200}
            height={200}
            cx="50%"
            cy="50%"
            innerRadius="45%"
            outerRadius="115%"
            barSize={20}
            data={data}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />

            <RadialBar angleAxisId={0} dataKey="value" cornerRadius={20} />
          </RadialBarChart>

          <div className="flex flex-col items-center justify-center absolute">
            <p className="text-lg font-bold text-gray-800">{total}</p>
          </div>
        </div>

        {/* text label */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-[#0022ff] rounded-full"></span>
            <p className="text-gray-800 text-sm">
              {indexed} đã ghi ({percentIndexed}%)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-[#4edac6] rounded-full"></span>
            <p className="text-gray-800 text-sm">
              {pending} đang chờ xử lý ({percentPending}%)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
