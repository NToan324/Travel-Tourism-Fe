'use client'

import { useState } from 'react'
import { CheckCircle, Circle } from 'lucide-react'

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

export default function TodoPlanCard() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Mua một ly cà phê ở Paris', completed: true },
    { id: 2, text: 'Đi đến Ngọn núi lớn', completed: false },
    { id: 3, text: 'Ăn tại một nhà hàng Nhật Bản thật sự', completed: false },
    { id: 4, text: 'Bơi trong đại dương', completed: false },
  ])
  const [open, setOpen] = useState(false)
  const [newTodo, setNewTodo] = useState('')

  const toggleTodo = (id: number) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const handleAddTodo = () => {
    if (newTodo.trim() === '') return
    setTodos((prev) => [...prev, { id: Date.now(), text: newTodo.trim(), completed: false }])
    setNewTodo('')
    setOpen(false)
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 w-full">
      <h3 className="font-semibold mb-4 text-lg text-gray-800">Kế hoạch cần làm trong năm</h3>

      <ul className="text-left space-y-4 text-sm max-h-60 overflow-y-auto">
        {todos.map((todo) => (
          <li
            key={todo.id}
            onClick={() => toggleTodo(todo.id)}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {todo.completed ? (
              <CheckCircle className="text-blue-500" size={20} />
            ) : (
              <Circle className="text-gray-400 group-hover:text-blue-400" size={20} />
            )}
            <span
              className={`transition-all line-clamp-2 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}
            >
              {todo.text}
            </span>
          </li>
        ))}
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
            <Button onClick={handleAddTodo} className="bg-blue-primary hover:bg-blue-hover text-white rounded-2xl">
              Thêm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
