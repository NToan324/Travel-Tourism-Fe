interface RagBoxMetricProps {
  value: number | string
  label: string
  percent?: number
}

export default function RagBoxMetric({ value, label, percent }: RagBoxMetricProps) {
  return (
    <div
      className="bg-white/30 border border-white backdrop-blur-lg rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition-all
                 flex flex-col justify-center cursor-pointer gap-2 w-[180px] h-[120px]"
    >
      <p className="text-4xl font-semibold text-gray-900">
        {typeof value === 'number' ? value.toLocaleString() : value}
        {percent !== undefined && <span className="text-gray-400 text-[14px] ml-1">({percent}%)</span>}
      </p>

      <p className="text-sm text-gray-500 font-semibold">{label}</p>
    </div>
  )
}
