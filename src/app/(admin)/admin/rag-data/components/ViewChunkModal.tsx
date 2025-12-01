import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

export function ViewChunkModal({ open, onOpenChange, chunk }: any) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Xem chunk</DialogTitle>
        </DialogHeader>

        <div className="p-3 border rounded-lg bg-gray-50 text-sm leading-relaxed whitespace-pre-wrap">{chunk.text}</div>

        <div className="pt-2 flex justify-between text-sm text-gray-600">
          <p>Token count: {chunk.token_count}</p>
          <p>Vector dim: {chunk.vector_dim}</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
