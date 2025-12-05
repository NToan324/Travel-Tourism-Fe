import Loading from '@/components/main/loading'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface ConfirmDeleteModalProps {
  open: boolean
  onOpenChange: (value: boolean) => void
  content?: string
  title?: string
  onConfirm: () => void
  isPending?: boolean
}

export function ConfirmDeleteModal({
  open,
  onOpenChange,
  content,
  title,
  onConfirm,
  isPending,
}: ConfirmDeleteModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title || 'Xóa hội thoại?'}</DialogTitle>
        </DialogHeader>
        <p className="text-gray-700">
          {content || 'Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa hội thoại này không?'}
        </p>

        <DialogFooter>
          <Button disabled={isPending} variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button disabled={isPending} variant="destructive" onClick={onConfirm}>
            Xóa
            {isPending && <Loading className="text-white" />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
