import React from 'react'

import ChangePasswordForm from '@/app/(user)/(unauth)/(personal)/change-password/components/ChangePasswordForm'
import ProfileLayout from '@/components/layout/profile'

const page = () => {
  return (
    <ProfileLayout>
      <ChangePasswordForm />
    </ProfileLayout>
  )
}

export default page
