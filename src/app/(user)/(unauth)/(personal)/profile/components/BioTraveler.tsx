import React from 'react'
import { LuPencilLine } from 'react-icons/lu'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface BioTravelerProps {
  bio?: string
  className?: string
  isEditing?: boolean
  onEdit?: () => void
}

export default function BioTraveler({ bio, className, isEditing, onEdit }: BioTravelerProps) {
  return (
    <div className={cn('rounded-2xl p-6 space-y-4 border border-black/20', className)}>
      {/* Header */}
      <div className="flex justify-between items-center gap-3">
        <h3 className="text-lg font-bold">Bio</h3>
        <Button variant={'outline'} onClick={onEdit}>
          <LuPencilLine />
          <span className="md:block hidden">{isEditing ? 'Lưu' : 'Chỉnh sửa'}</span>
        </Button>
      </div>

      {isEditing ? (
        <textarea
          defaultValue={bio}
          className="min-h-[140px] w-full max-h-[300px] border border-black/20 rounded-[8px] p-2 outline-none text-sm bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 resize-none transition duration-300"
          placeholder="Viết đôi dòng về bạn..."
        />
      ) : (
        <p className="text-base font-medium whitespace-pre-line">
          {bio ||
            `Hi 👋 Tôi là một traveler đam mê khám phá văn hoá bản địa, con người và trải nghiệm những điều mới mẻ trong từng chuyến đi.

Tôi đặc biệt yêu thích những hành trình gần gũi với thiên nhiên, nơi có thể cảm nhận sự bình yên, thư thái và được sống chậm lại.`}
        </p>
      )}
    </div>
  )
}
