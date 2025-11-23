import PlanSidebar from '@/components/main/plan-sidebar'

export const PlanLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen w-full bg-white flex justify-center items-start p-6">
      <div className="flex md:flex-row flex-col gap-10 w-full md:bg-[#eff7ff] md:p-6 rounded-4xl">
        <PlanSidebar />
        {children}
      </div>
    </div>
  )
}
