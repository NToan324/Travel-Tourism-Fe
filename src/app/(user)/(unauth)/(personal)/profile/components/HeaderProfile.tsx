import React from 'react'
import Image from 'next/image'

import { DialogUpdateAvatarProfile } from '@/app/(user)/(unauth)/(personal)/profile/components/DialogUpdateAvatarProfile'
import { cn } from '@/lib/utils'

interface HeaderProfileProps {
  userAvatar?: string
  className?: string
  open: boolean
  setOpen: (open: boolean) => void
}

const HeaderProfile = ({ ...props }: HeaderProfileProps) => {
  return (
    <div className={cn('flex justify-start items-center gap-6', props.className)}>
      <div className="relative overflow-hidden w-24 h-24 md:w-32 md:h-32 rounded-full shrink-0">
        <Image
          src={props.userAvatar || 'https://avatar.iran.liara.run/public'}
          alt="avatar"
          fill
          objectFit="cover"
          className="absolute"
        />
      </div>
      <div className="flex flex-col justify-start items-start gap-3">
        <DialogUpdateAvatarProfile open={props.open} setOpen={props.setOpen} data={props.userAvatar || ''} />
        <p className="text-sm font-medium text-black/50 text-left max-w-3xs">
          Vui lòng chọn định dạng 1000x1000 px để có chất lượng ảnh tốt nhất.
        </p>
      </div>
    </div>
  )
}

export default HeaderProfile
