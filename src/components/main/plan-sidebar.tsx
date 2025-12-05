import { usePathname, useRouter } from 'next/navigation'
import { CalendarDays, Home, Plus } from 'lucide-react'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useScheduleStore } from '@/stores/schedule.store'

const PlanSidebar = () => {
  const router = useRouter()
  const pathName = usePathname()
  const currentPage = useScheduleStore((state) => state.currentPage)
  const limit = useScheduleStore((state) => state.limit)

  const handleChangePage = (path: string) => {
    router.push(path)
  }

  const sidebarItems = [
    {
      key: 'Tổng quan',
      href: '/plan',
      icon: <Home size={24} />,
    },
    {
      key: 'Tạo lịch trình mới',
      href: '/plan/schedule-manual',
      icon: <Plus size={24} />,
    },
    {
      key: 'Lịch trình của tôi',
      href: `/plan/schedules?page=${currentPage}&limit=${limit}`,
      icon: <CalendarDays size={24} />,
    },
  ]

  return (
    <aside className="w-full md:w-[80px] bg-white rounded-3xl shadow p-4 flex items-start justify-start">
      <div className="flex md:flex-col items-center gap-8 w-full">
        <div className="flex md:flex-col gap-6 md:justify-start justify-between w-full">
          {sidebarItems.map((item) => {
            const isActive = pathName === item.href.split('?')[0]

            return (
              <Tooltip key={item.key}>
                <TooltipTrigger asChild>
                  <button
                    className={`${isActive ? 'bg-blue-100' : ''} p-3 cursor-pointer rounded-2xl hover:bg-blue-100 transition-all duration-300`}
                    onClick={() => handleChangePage(item.href)}
                  >
                    <span className={`${isActive ? 'text-blue-500' : 'text-gray-600'} transition-all duration-300`}>
                      {item.icon}
                    </span>
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  arrowClassName="bg-transparent fill-transparent"
                  side="right"
                  className="text-sm font-medium bg-blue-100/30 border-blue-400/50 backdrop-blur-lg text-black shadow-lg border"
                >
                  {item.key}
                </TooltipContent>
              </Tooltip>
            )
          })}
        </div>
      </div>
    </aside>
  )
}

export default PlanSidebar
