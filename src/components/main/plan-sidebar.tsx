import { usePathname, useRouter } from 'next/navigation'
import { CalendarDays, Home, Plus } from 'lucide-react'

import { useScheduleStore } from '@/stores/schedule.store'

const PlanSidebar = () => {
  const router = useRouter()
  const pathName = usePathname()
  const currentPage = useScheduleStore((state) => state.currentPage)
  const limit = useScheduleStore((state) => state.limit)

  const handleChangePage = (path: string) => {
    router.push(path)
  }

  return (
    <aside className="w-full md:w-[80px] bg-white rounded-3xl shadow p-4 flex items-start justify-start">
      <div className="flex md:flex-col items-center gap-8 w-full">
        {/* Navigation icons */}
        <div className="flex md:flex-col gap-6 md:justify-start justify-between w-full">
          <button
            className={`${pathName === '/plan' ? 'bg-blue-100' : ''} p-3 cursor-pointer rounded-2xl hover:bg-blue-100 transition-all duration-300`}
            onClick={() => handleChangePage('/plan')}
          >
            <Home
              className={`${pathName === '/plan' ? 'text-blue-500' : 'text-gray-600'} transition-all duration-300`}
              size={24}
            />
          </button>

          <button
            className={`${pathName === '/plan/schedule-manual' ? 'bg-blue-100' : ''} p-3 cursor-pointer rounded-2xl hover:bg-blue-100 transition-all duration-300`}
            onClick={() => handleChangePage('/plan/schedule-manual')}
          >
            <Plus
              className={`${pathName === '/plan/schedule-manual' ? 'text-blue-500' : 'text-gray-600'} transition-all duration-300`}
              size={24}
            />
          </button>

          <button
            className={`${pathName === '/plan/schedules' ? 'bg-blue-100' : ''} p-3 cursor-pointer rounded-2xl hover:bg-blue-100 transition-all duration-300`}
            onClick={() => handleChangePage(`/plan/schedules?page=${currentPage}&limit=${limit}`)}
          >
            <CalendarDays
              className={`${pathName === '/plan/schedules' ? 'text-blue-500' : 'text-gray-600'} transition-all duration-300`}
              size={24}
            />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default PlanSidebar
