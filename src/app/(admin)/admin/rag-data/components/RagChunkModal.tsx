import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const mockChunks = [
  {
    id: 'c001',
    text: 'Trí tuệ nhân tạo là lĩnh vực nghiên cứu...',
    token_count: 122,
    vector_dim: 1024,
  },
  {
    id: 'c002',
    text: 'Trong khóa huấn luyện AI, bạn sẽ học về...',
    token_count: 98,
    vector_dim: 1024,
  },
]

export default function RagChunkModal({ open, onOpenChange, knowledge }: any) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>📚 {knowledge.name}</DialogTitle>
        </DialogHeader>

        <p className="pb-2 text-gray-600 text-sm">{knowledge.desc}</p>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Chunk</TableHead>
              <TableHead>Tokens</TableHead>
              <TableHead>Vector</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {mockChunks.map((chunk) => (
              <TableRow key={chunk.id}>
                <TableCell className="truncate max-w-[350px]">{chunk.text}</TableCell>
                <TableCell>{chunk.token_count}</TableCell>
                <TableCell>{chunk.vector_dim}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DialogContent>
    </Dialog>
  )
}
