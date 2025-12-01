'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'

interface CreateKnowledgeModalProps {
  open: boolean
  onOpenChange: (value: boolean) => void
  onConfirm: (data: any) => void
  documents: {
    id: string
    filename: string
  }[]
}

export default function CreateKnowledgeModal({ open, onOpenChange, onConfirm, documents }: CreateKnowledgeModalProps) {
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [active, setActive] = useState(true)
  const [selectedDocs, setSelectedDocs] = useState<string[]>([])

  const toggleSelectDoc = (id: string) => {
    if (selectedDocs.includes(id)) setSelectedDocs(selectedDocs.filter((x) => x !== id))
    else setSelectedDocs([...selectedDocs, id])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Tạo Knowledge mới</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 pb-1">Tên*</p>
            <Input placeholder="Nhập tên knowledge..." value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div>
            <p className="text-sm text-gray-600 pb-1">Mô tả</p>
            <Textarea
              placeholder="Nhập mô tả..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">Kích hoạt</p>
            <Switch checked={active} onCheckedChange={setActive} />
          </div>

          {/* Document selection */}
          <div className="border rounded-xl p-3">
            <p className="text-sm text-gray-700 font-medium pb-2">Chọn documents để thêm</p>

            {documents.length === 0 ? (
              <p className="text-sm text-gray-500">Chưa có tài liệu nào…</p>
            ) : (
              <div className="space-y-2 max-h-[200px] overflow-auto pr-2">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center text-sm gap-2">
                    <Checkbox checked={selectedDocs.includes(doc.id)} onCheckedChange={() => toggleSelectDoc(doc.id)} />
                    <span className="text-gray-700">{doc.filename}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => {
                onConfirm({ name, desc, active, documents: selectedDocs })
                onOpenChange(false)
              }}
              disabled={!name}
            >
              Tạo mới
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
