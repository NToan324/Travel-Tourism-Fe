'use client'

import { useState } from 'react'
import CreateUserModal from '@admin/admin/user/components/CreateUserModal'
import { Edit, Lock, Plus, RefreshCcw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { convertStringToDate } from '@/utils/helpers'

const mockUsers = [
  {
    id: 'u001',
    name: 'Nguyễn Văn A',
    email: 'vana@gmail.com',
    role: 'Admin',
    createdAt: '2024-09-22 20:40:07',
    status: 'Hoạt động',
    active: true,
  },
  {
    id: 'u002',
    name: 'Trần Thị B',
    email: 'thib@gmail.com',
    role: 'User',
    createdAt: '2024-09-22 20:39:46',
    status: 'Bị khóa',
    active: false,
  },
]

interface UserTableProps {
  onSelect: (item: (typeof mockUsers)[0]) => void
}

export default function UserTable({ onSelect }: UserTableProps) {
  const [search, setSearch] = useState('')
  const [openCreateModal, setOpenCreateModal] = useState(false)

  const filtered = mockUsers.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) || item.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreateUser = (data: (typeof mockUsers)[0]) => {
    console.log('👤 User mới:', data)
  }

  return (
    <div className="p-4 bg-white border rounded-2xl shadow space-y-4">
      <div className="flex justify-between items-center">
        <Input
          className="w-[300px] h-[42px] rounded-xl"
          placeholder="Tìm theo tên hoặc email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setOpenCreateModal(true)}>
          <Plus size={18} className="mr-2" />
          Thêm người dùng
        </Button>
      </div>

      {/* Bảng */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tên</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Vai trò</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Kích hoạt</TableHead>
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filtered.map((item) => (
            <TableRow key={item.id} onClick={() => onSelect(item)} className="cursor-pointer">
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>
                <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">{item.role}</span>
              </TableCell>
              <TableCell>{convertStringToDate(item.createdAt)}</TableCell>
              <TableCell>
                <span
                  className={`px-3 py-1 text-xs rounded-full ${
                    item.active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}
                >
                  {item.status}
                </span>
              </TableCell>
              <TableCell>
                <Switch checked={item.active} />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <TooltipProvider>
                    {/* Reset password */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-purple-400 text-purple-600 hover:bg-purple-50"
                        >
                          <RefreshCcw size={16} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Reset mật khẩu</TooltipContent>
                    </Tooltip>

                    {/* Edit */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-yellow-400 text-yellow-600 hover:bg-yellow-50"
                        >
                          <Edit size={16} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Chỉnh sửa</TooltipContent>
                    </Tooltip>

                    {/* Lock */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="sm" variant="outline" className="border-red-400 text-red-600 hover:bg-red-50">
                          <Lock size={16} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Khóa tài khoản</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {openCreateModal && (
        <CreateUserModal open={openCreateModal} onOpenChange={setOpenCreateModal} onConfirm={handleCreateUser} />
      )}
    </div>
  )
}
