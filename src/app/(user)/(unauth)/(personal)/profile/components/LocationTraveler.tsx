import React from 'react'
import { GrLocation } from 'react-icons/gr'
import { LuPencilLine } from 'react-icons/lu'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface LocationTravelerProps {
  location?: string
  className?: string
  isEditing?: boolean
  onEdit?: () => void
}

const LocationTraveler = ({ location, className, isEditing, onEdit }: LocationTravelerProps) => {
  return (
    <div className={cn('rounded-2xl p-6 space-y-4 border border-black/20 bg-gray-50', className)}>
      {/* HEADER */}
      <div className="flex justify-between items-center gap-3">
        <h3 className="text-lg font-bold">Địa điểm hiện tại</h3>

        {isEditing ? (
          <p onClick={onEdit} className="cursor-pointer">
            Cancel
          </p>
        ) : (
          <Button
            variant={'outline'}
            onClick={onEdit}
            className="h-8 px-3 text-sm flex items-center gap-2 border-black/20 text-black/70 bg-white"
          >
            <LuPencilLine className="text-[16px]" />
            <span className="md:block hidden">Chỉnh sửa</span>
          </Button>
        )}
      </div>

      <div className="flex justify-between items-center gap-3">
        {isEditing ? (
          <div className="bg-white flex items-center gap-1 rounded-[8px] h-10 px-3 flex-1 border border-black/20 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30 transition duration-300">
            <GrLocation className="text-black/60" />
            <input
              defaultValue={location}
              placeholder="Quận 7, TP Hồ Chí Minh"
              className="flex-1 outline-none bg-transparent text-sm"
            />
          </div>
        ) : (
          <p className="text-base font-semibold flex-1">{location || 'Chưa cập nhật vị trí'}</p>
        )}

        {isEditing && (
          <Button className="h-9 px-4 text-sm bg-blue-500 hover:bg-blue-600 text-white whitespace-nowrap">
            Lưu thay đổi
          </Button>
        )}
      </div>
    </div>
  )
}

export default LocationTraveler
