'use client'

import { useState } from 'react'
import HeaderTitleAdmin from '@admin/admin/(components)/Header'
import UserDetailModal from '@admin/admin/user/components/UserDetailModal'
import UserTable from '@admin/admin/user/components/UserTable'

interface UserItem {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
  status: string
  active: boolean
}

export default function page() {
  const [openModal, setOpenModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null)

  return (
    <div className="space-y-8">
      <HeaderTitleAdmin title="Quản lý người dùng" subTitle="25 người" />
      <UserTable
        onSelect={(item) => {
          setSelectedUser(item)
          setOpenModal(true)
        }}
      />

      {selectedUser && <UserDetailModal open={openModal} onOpenChange={setOpenModal} user={selectedUser} />}
    </div>
  )
}
