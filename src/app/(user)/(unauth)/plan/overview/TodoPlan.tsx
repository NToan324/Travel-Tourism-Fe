'use client'

import { useState } from 'react'
import { CheckCircle, Circle } from 'lucide-react'

import Loading from '@/components/main/loading'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useCreatePlan, useTogglePlan } from '@/hooks/usePlan'
import { PlanResponse } from '@/types/plan.type'

interface TodoPlanCardProps {
  plans: PlanResponse[]
}

export default function TodoPlanCard({ plans }: TodoPlanCardProps) {
  const [newTodo, setNewTodo] = useState('')
  const { mutate: createPlan, isPending: isPendingCreatePlan } = useCreatePlan()
  const { mutate: togglePlan } = useTogglePlan()

  const [open, setOpen] = useState(false)

  const toggleTodo = (id: string) => {
    togglePlan(id)
  }

  const handleAddTodo = (value: string) => {
    if (!value.trim()) return
    createPlan(
      { title: value },
      {
        onSuccess: () => {
          setOpen(false)
        },
      }
    )
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 w-full">
      <h3 className="font-semibold mb-4 text-lg text-gray-800">Kế hoạch cần làm trong năm</h3>

      <ul className="text-left space-y-4 text-sm max-h-60 overflow-y-auto">
        {plans.length > 0 ? (
          plans.map((todo) => (
            <li
              key={todo._id}
              onClick={() => toggleTodo(todo._id)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              {todo.is_completed ? (
                <CheckCircle className="text-blue-500 shrink-0" size={20} />
              ) : (
                <Circle className="text-gray-400 group-hover:text-blue-400 shrink-0" size={20} />
              )}
              <span
                className={`transition-all line-clamp-2 ${todo.is_completed ? 'line-through text-gray-400' : 'text-gray-700'}`}
              >
                {todo.title}
              </span>
            </li>
          ))
        ) : (
          <p className="text-center">
            Chưa có kế hoạch nào được tạo. Hãy thêm kế hoạch để bắt đầu lên kế hoạch cho những chuyến đi của bạn!
          </p>
        )}
      </ul>
      {/* Dialog Add Todo */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="w-full mt-5 h-10 rounded-full bg-blue-primary hover:bg-blue-hover text-white text-sm">
            Thêm kế hoạch mới
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Thêm kế hoạch mới</DialogTitle>
            <DialogDescription>Viết ra điều bạn muốn đạt được trong năm nay.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input placeholder="e.g. Travel to Da Nang" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} className="mr-2 rounded-2xl">
              Hủy
            </Button>
            <Button
              disabled={isPendingCreatePlan}
              onClick={() => handleAddTodo(newTodo)}
              className="bg-blue-primary hover:bg-blue-hover text-white rounded-2xl"
            >
              Thêm
              {isPendingCreatePlan && <Loading />}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
