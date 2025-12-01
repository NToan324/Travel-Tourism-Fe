import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface ViewDocumentModalProps {
  open: boolean
  onOpenChange: (value: boolean) => void
  filename: string
  url: string
}

export function ViewDocumentModal({ open, onOpenChange, filename, url }: ViewDocumentModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{filename}</DialogTitle>
        </DialogHeader>

        <iframe src={url} className="w-full h-[600px] rounded-lg border" />
      </DialogContent>
    </Dialog>
  )
}
