'use client'

import { useState } from 'react'
import CreateTouristPlaceForm from '@admin/admin/posts/components/CreateTouristPlaceModal'
import { Edit, Lock, RefreshCcw } from 'lucide-react'

import Loading from '@/components/main/loading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { PlaceResponse } from '@/types/place.type'
import { convertStringToDate } from '@/utils/helpers'

interface TouristPlaceTableProps {
  onSelect: (item: PlaceResponse) => void
  onCreate: () => void
  data?: PlaceResponse[]
  isPending?: boolean
}

export default function TouristPlaceTable({ onSelect, onCreate, data, isPending }: TouristPlaceTableProps) {
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)

  const renderCategoryBadge = (type: string) => {
    switch (type) {
      case 'food':
        return <span className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-600">Món ăn</span>
      case 'attraction':
        return <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">Điểm tham quan</span>
      case 'hotel':
        return <span className="px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-600">Khách sạn</span>
      case 'activity':
        return <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">Hoạt động</span>
      default:
        return <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600">Khác</span>
    }
  }

  return (
    <div className="p-4 bg-white border rounded-2xl shadow space-y-4">
      {/* SEARCH + CREATE */}
      <div className="flex justify-between items-center">
        <Input
          className="w-[320px] h-[42px] rounded-xl"
          placeholder="Tìm theo tên hoặc địa chỉ"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <CreateTouristPlaceForm open={open} setOpen={setOpen} onCreate={onCreate} />
      </div>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Số thứ tự</TableHead>
            <TableHead>Tên địa điểm</TableHead>
            <TableHead>Mô tả</TableHead>
            <TableHead>Phân loại</TableHead>
            <TableHead>Ngày tạo</TableHead>
            {/* <TableHead>Trạng thái</TableHead> */}
            {/* <TableHead>Kích hoạt</TableHead> */}
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isPending || !data ? (
            <TableRow>
              <TableCell colSpan={6}>
                <div className="flex justify-center items-center">
                  <Loading className="text-blue-500" />
                </div>
              </TableCell>
            </TableRow>
          ) : data?.length > 0 ? (
            data?.map((item, index) => (
              <TableRow key={item._id} onClick={() => onSelect(item)} className="cursor-pointer">
                <TableCell>{index + 1}</TableCell>
                <TableCell className="max-w-2xs truncate">{item.name}</TableCell>

                <TableCell className="max-w-2xs truncate text-gray-600">
                  <div className="text-wrap line-clamp-3">{item.description}</div>
                </TableCell>

                <TableCell>{renderCategoryBadge(item.type)}</TableCell>

                <TableCell>{convertStringToDate(item.created_at)}</TableCell>

                {/* <TableCell>
                <span
                  className={`px-3 py-1 text-xs rounded-full ${
                    item.active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}
                >
                  {item.status}
                </span>
              </TableCell> */}

                {/* <TableCell>
                <Switch checked={item.active} />
              </TableCell> */}

                <TableCell>
                  <div className="flex justify-end gap-2">
                    <TooltipProvider>
                      {/* Re-index */}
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
                        <TooltipContent>Re-index dữ liệu</TooltipContent>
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
                        <TooltipContent>Ẩn địa điểm</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6}>
                <div className="flex justify-center items-center">Không có dữ liệu</div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
