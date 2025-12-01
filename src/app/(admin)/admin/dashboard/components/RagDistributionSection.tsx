import RagBoxMetric from '@admin/admin/dashboard/components/RagBoxMetric'

interface RagDistributionSectionProps {
  metrics: {
    value: number | string
    label: string
    percent?: number
  }[]
}

export default function RagDistributionSection({ metrics }: RagDistributionSectionProps) {
  return (
    <div
      className="rounded-3xl p-8 shadow-sm "
      style={{
        backgroundImage: 'url(/images/work-dlcw.jpg)',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'top',
      }}
    >
      <p className="text-2xl font-bold text-gray-800">Phân phối nội dung theo khu vực</p>
      <p className="text-sm text-gray-500 mt-1">Tổng quan về việc nhập nội dung</p>

      <div className="flex gap-5 mt-6">
        {metrics.map((m, i) => (
          <RagBoxMetric key={i} value={m.value} label={m.label} percent={m.percent} />
        ))}
      </div>
    </div>
  )
}
