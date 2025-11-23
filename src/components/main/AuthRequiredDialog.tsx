'use client'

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

interface AuthRequiredDialogProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export function AuthRequiredDialog({ open, setOpen }: AuthRequiredDialogProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Bạn cần đăng nhập</DialogTitle>
          <DialogDescription className="text-sm">
            Vui lòng đăng nhập để tiếp tục sử dụng tính năng này. Sau khi đăng nhập, bạn có thể lưu lịch trình, đánh dấu
            địa điểm yêu thích và xem lại lịch sử truy vấn.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button variant="outline">Để sau</Button>
          </DialogClose>

          <Button
            onClick={() => {
              window.location.href = '/login'
            }}
          >
            Đăng nhập ngay
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
