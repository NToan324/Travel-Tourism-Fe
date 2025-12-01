'use client'

import React, { useMemo, useState } from 'react'
import { IoIosClose } from 'react-icons/io'
import { LuCheck } from 'react-icons/lu'

import BioTraveler from '@/app/(user)/(unauth)/(personal)/profile/components/BioTraveler'
import HeaderProfile from '@/app/(user)/(unauth)/(personal)/profile/components/HeaderProfile'
import LocationTraveler from '@/app/(user)/(unauth)/(personal)/profile/components/LocationTraveler'
import PersonalInfo from '@/app/(user)/(unauth)/(personal)/profile/components/PersonalInfo'
import { ChartRadialShape } from '@/components/ui/radial-chart'
import { useAuthStore } from '@/stores/auth.store'
import { isStepCompleted } from '@/utils/checkProfileUser'

export const PROFILE_COMPLETION_STEPS = [
  {
    key: 'setupAccount',
    label: 'Thiết lập tài khoản',
    percent: 10,
  },
  {
    key: 'uploadAvatar',
    label: 'Ảnh đại diện người dùng',
    percent: 5,
  },
  {
    key: 'personalInfo',
    label: 'Thông tin cá nhân',
    percent: 10,
  },
  {
    key: 'location',
    label: 'Vị trí hiện tại',
    percent: 20,
  },
  {
    key: 'bio',
    label: 'Giới thiệu bản thân',
    percent: 15,
  },
  {
    key: 'travelPreferences',
    label: 'Sở thích du lịch',
    percent: 10,
  },
]

export default function page() {
  const [openChangeAvatar, setOpenChangeAvatar] = useState(false)
  const [editPersonalInfo, setEditPersonalInfo] = useState(false)
  const [editLocation, setEditLocation] = useState(false)
  const [isEditingBio, setIsEditingBio] = useState(false)
  const [completionPercentage, setCompletionPercentage] = useState(0)

  const user = useAuthStore((state) => state.user)
  useMemo(() => {
    const completionPercentage = PROFILE_COMPLETION_STEPS.reduce((acc, step) => {
      if (user && isStepCompleted(user, step.key)) {
        return acc + step.percent
      }
      return acc
    }, 0)
    setCompletionPercentage(completionPercentage)
  }, [user])

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[300px_1fr] bg-white/10 p-8 gap-8">
      <div className="lg:block hidden"></div>
      <div className="flex flex-col gap-6">
        <h1 className="text-[clamp(1.5rem,2.5vw,1.875rem)] font-bold">Chỉnh sửa thông tin</h1>
        <div className="grid lg:grid-cols-[1fr_300px] gap-8">
          <div className="rounded-3xl bg-white divide-y divide-black/20 border-black/20 border">
            <HeaderProfile
              userAvatar={user?.avatar}
              open={openChangeAvatar}
              setOpen={setOpenChangeAvatar}
              className="p-4 md:p-8"
            />
            <div className="p-4 md:p-8 space-y-6">
              <PersonalInfo
                user={user}
                isEditing={editPersonalInfo}
                onEdit={() => setEditPersonalInfo(!editPersonalInfo)}
              />
              <LocationTraveler
                location={user?.address}
                isEditing={editLocation}
                onEdit={() => setEditLocation(!editLocation)}
              />
              <BioTraveler bio={''} isEditing={isEditingBio} onEdit={() => setIsEditingBio(!isEditingBio)} />
            </div>
          </div>
          <div className="lg:flex hidden rounded-3xl bg-white p-8 divide-black/20 border-black/20 border gap-6 justify-start items-center flex-col">
            <h3 className="text-center text-xl font-bold">Hoàn thành hồ sơ</h3>
            <ChartRadialShape percent={completionPercentage} />
            <div className="grid grid-cols-1 gap-4 w-full">
              {PROFILE_COMPLETION_STEPS.map((step) => {
                const isCompleted = user ? isStepCompleted(user, step.key) : false
                return (
                  <div className="flex justify-start items-center gap-2" key={step.key}>
                    <div className="size-5">
                      {isCompleted ? <LuCheck size={18} /> : <IoIosClose size={24} className="text-black/50" />}
                    </div>
                    <p>{step.label}</p>
                    <span className={`${isCompleted ? 'text-blue-500 font-bold' : 'text-black/50'}`}>
                      {step.percent}%
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
