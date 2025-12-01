import { LuPencilLine } from 'react-icons/lu'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { User } from '@/types/auth.type'

interface PersonalInfoProps {
  user?: User | null
  className?: string
  isEditing?: boolean
  onEdit?: () => void
}

const PersonalInfo = ({ user, isEditing, onEdit, className }: PersonalInfoProps) => {
  return (
    <div className={cn('rounded-2xl p-6 space-y-4 border border-black/20', className)}>
      <div className="flex justify-between items-center gap-3">
        <h3 className="text-lg font-bold">Thông tin cá nhân</h3>
        <Button variant={'outline'} onClick={onEdit}>
          <LuPencilLine />
          <span className="md:block hidden">{isEditing ? 'Lưu' : 'Chỉnh sửa'}</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
        <div className="flex flex-col gap-2 text-start">
          <Label className="text-black/50">Họ và tên</Label>
          {isEditing ? (
            <Input defaultValue={user?.fullName || ''} className="h-10" />
          ) : (
            <p className="text-base font-semibold">{user?.fullName || 'Unknown User'}</p>
          )}
        </div>

        <div className="flex flex-col gap-2 text-start">
          <Label className="text-black/50">Email</Label>
          {isEditing ? (
            <Input defaultValue={user?.email || ''} className="h-10" />
          ) : (
            <p className="text-base font-semibold">{user?.email || 'Unknown Email'}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default PersonalInfo
