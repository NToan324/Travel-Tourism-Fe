'use client'

import React from 'react'

import { CommonLayoutProps } from '@/types/common.type'

export const EmptyLayout = ({ children }: CommonLayoutProps) => {
  return <main>{children}</main>
}
