import React from 'react'

import { Spinner } from '@/components/ui/shadcn-io/spinner'
import { cn } from '@/lib/utils'

interface LoadingProps {
  width?: number
  height?: number
  className?: string
  variant?: 'default' | 'circle' | 'pinwheel' | 'circle-filled' | 'ellipsis' | 'ring' | 'bars' | 'infinite'
}

export default function Loading({
  variant = 'circle',
  className = 'text-white',
  width = 24,
  height = 24,
}: LoadingProps) {
  return <Spinner variant={variant} className={cn(className)} width={width} height={height} />
}
