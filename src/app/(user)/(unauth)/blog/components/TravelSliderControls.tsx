'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TravelSliderControlsProps {
  current: number
  onPrev: () => void
  onNext: () => void
  className?: string
}

export default function TravelSliderControls({ current, onPrev, onNext, className }: TravelSliderControlsProps) {
  return (
    <div className={cn('w-full flex items-center justify-between gap-6 mt-10', className)}>
      {/* LEFT: Buttons */}
      <div className="flex items-center gap-4">
        {/* Prev */}
        <Button
          variant={'ghost'}
          onClick={onPrev}
          className="md:w-16 md:h-16 w-12 h-12 group hover:bg-white/10 hover:backdrop-blur-[4px] duration-300 flex items-center justify-center rounded-full border border-white/40 transition"
        >
          <ChevronLeft className="text-white group-hover:scale-110 duration-300 transition-all" size={20} />
        </Button>

        {/* Next */}
        <Button
          variant={'ghost'}
          onClick={onNext}
          className="md:w-16 md:h-16 w-12 h-12 group hover:bg-white/10 hover:backdrop-blur-[4px] duration-300 flex items-center justify-center rounded-full border border-white/40 transition"
        >
          <ChevronRight className="text-white group-hover:scale-125 duration-300 transition-all" size={20} />
        </Button>
      </div>

      {/* LINE */}
      <div className="flex-1 h-[1.5px] bg-white/40 mx-4" />

      {/* PAGE NUMBER */}
      <div className="text-white text-4xl font-semibold tracking-wide">{current.toString().padStart(2, '0')}</div>
    </div>
  )
}
