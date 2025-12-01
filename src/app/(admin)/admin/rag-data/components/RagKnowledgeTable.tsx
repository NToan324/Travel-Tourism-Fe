'use client'

import { useState } from 'react'
import CreateKnowledgeModal from '@admin/admin/rag-data/components/CreateKnowledgeModal'
import { Edit, FileText, Plus, RefreshCcw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const mockData = [
  {
    id: 'k001',
    name: 'Khóa học huấn luyện AI',
    desc: 'Hữu ích khi bạn muốn trả lời các câu hỏi liên quan đến Khóa học huấn luyện AI',
    createdBy: 'Vincent Le',
    updatedAt: '2024-09-22 20:40:07',
    status: 'Đã cập nhật',
    active: true,
  },
  {
    id: 'k002',
    name: 'Khóa học Tiktok Marketing',
    desc: 'Hữu ích khi bạn muốn trả lời các câu hỏi liên quan đến Khóa học Tiktok Marketing',
    createdBy: 'Vincent Le',
    updatedAt: '2024-09-22 20:39:46',
    status: 'Đã cập nhật',
    active: true,
  },
]

const documentsFromDatabase = [
  { id: '001', filename: 'hanoi-food.pdf' },
  { id: '002', filename: 'danang-tour-guide.pdf' },
  { id: '003', filename: 'vietnam-streetfood.txt' },
]

export default function RagKnowledgeTable({ onSelect }: any) {
  const [search, setSearch] = useState('')
  const [openCreateModal, setOpenCreateModal] = useState(false)

  const filtered = mockData.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))

  const handleCreateKnowledge = (data: any) => {
    console.log('📌 Knowledge vừa tạo:', data)
  }

  return (
    <div className="p-4 bg-white border rounded-2xl shadow space-y-4">
      {/* Thanh tìm kiếm + nút tạo */}
      <div className="flex justify-between items-center">
        <Input
          className="w-[300px] h-[42px] rounded-xl"
          placeholder="Tìm kiếm theo tên"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setOpenCreateModal(true)}>
          <Plus size={18} className="mr-2" />
          Tạo mới
        </Button>
      </div>

      {/* Bảng */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tên</TableHead>
            <TableHead>Mô tả</TableHead>
            <TableHead>Người tạo</TableHead>
            <TableHead>Cập nhật lúc</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Kích hoạt</TableHead>
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filtered.map((item) => (
            <TableRow key={item.id} onClick={() => onSelect(item)} className="cursor-pointer">
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell className="text-gray-600 whitespace-pre-wrap break-words break-all max-w-[200px]">
                {item.desc}
              </TableCell>
              <TableCell>{item.createdBy}</TableCell>
              <TableCell>{item.updatedAt}</TableCell>
              <TableCell>
                <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">{item.status}</span>
              </TableCell>
              <TableCell>
                <Switch checked={item.active} />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <TooltipProvider>
                    {/* Thêm tài liệu */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white px-3">
                          <FileText size={16} className="mr-1" /> Thêm
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Thêm tài liệu vào bộ kiến thức</TooltipContent>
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
                      <TooltipContent>Chỉnh sửa chủ đề</TooltipContent>
                    </Tooltip>

                    {/* Refresh / Re-index */}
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
                      <TooltipContent>Tái lập chỉ mục (Re-index)</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {openCreateModal && (
        <CreateKnowledgeModal
          open={openCreateModal}
          onOpenChange={setOpenCreateModal}
          onConfirm={handleCreateKnowledge}
          documents={documentsFromDatabase} // lấy từ API hoặc mock
        />
      )}
    </div>
  )
}
