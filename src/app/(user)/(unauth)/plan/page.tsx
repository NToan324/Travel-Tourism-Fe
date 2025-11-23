'use client'

import Overview from '@/app/(user)/(unauth)/plan/overview//page'
import { PlanLayout } from '@/components/layout/plan'

export default function Page() {
  return (
    <PlanLayout>
      <Overview />
    </PlanLayout>
  )
}
