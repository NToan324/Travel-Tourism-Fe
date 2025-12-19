'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'

interface CreateUserModalProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  onConfirm: (data: { name: string; email: string; role: string; active: boolean }) => void
}

export default function CreateUserModal({ open, onOpenChange, onConfirm }: CreateUserModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('User')
  const [active, setActive] = useState(true)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl max-w-md">
        <DialogHeader>
          <DialogTitle>Tạo user mới</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input placeholder="Tên user" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Vai trò (Admin/User)" value={role} onChange={(e) => setRole(e.target.value)} />

          <div className="flex items-center justify-between">
            <span>Kích hoạt</span>
            <Switch checked={active} onCheckedChange={setActive} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button
            onClick={() =>
              onConfirm({
                name,
                email,
                role,
                active,
              })
            }
          >
            Tạo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
