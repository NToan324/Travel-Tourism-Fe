'use client'

import Preview from '@/components/main/Preview'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScheduleResponse } from '@/types/schedule.type'

interface TripDetailDialogProps {
  open: boolean
  setOpen: (open: boolean) => void
  data: ScheduleResponse | null
  coverImage?: string
}

export function TripDetailDialog({ open, setOpen, data }: TripDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="!max-w-4xl w-full h-3/4">
        {/* Header */}
        <DialogHeader className="p-6 border-b bg-gray-50">
          <DialogTitle className="text-xl font-bold tracking-wide">Chi tiết lịch trình — {data?.location}</DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            Xem đầy đủ thông tin lịch trình, khách sạn, thời tiết và các hoạt động du lịch của bạn.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[90vh] overflow-y-auto">
          <Preview data={data || ({} as ScheduleResponse)} ItineraryColumn={2} />
        </div>

        <DialogFooter className="p-6 border-t bg-gray-50 flex justify-end">
          <DialogClose asChild>
            <Button className="bg-blue-700 hover:bg-blue-800 text-white">Đóng</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
