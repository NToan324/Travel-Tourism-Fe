'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface UserDetailModalProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  user: {
    id: string
    name: string
    email: string
    role: string
    createdAt: string
    status: string
    active: boolean
  }
}

export default function UserDetailModal({ open, onOpenChange, user }: UserDetailModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl max-w-lg">
        <DialogHeader>
          <DialogTitle>Thông tin User</DialogTitle>
        </DialogHeader>

        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <b>Tên:</b> {user.name}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Vai trò:</b> {user.role}
          </p>
          <p>
            <b>Trạng thái:</b> {user.status}
          </p>
          <p>
            <b>Ngày tạo:</b> {user.createdAt}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
