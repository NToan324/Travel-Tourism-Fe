'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

interface CircularProgressProps {
  renderLabel?: (progress: number) => number | string
  currentValue: number
  totalValue: number
  value?: number
  size?: number
  strokeWidth?: number
  circleStrokeWidth?: number
  progressStrokeWidth?: number
  shape?: 'square' | 'round'
  className?: string
  progressClassName?: string
  labelClassName?: string
  showLabel?: boolean
  labelTitle?: string
}

export const CircularProgress = ({
  renderLabel,
  currentValue,
  totalValue,
  progressClassName,
  labelClassName,
  showLabel = true,
  labelTitle = '',
  shape = 'round',
  size = 120,
  circleStrokeWidth = 10,
  progressStrokeWidth = 10,
}: CircularProgressProps) => {
  // % hoàn thành
  const percentage = totalValue === 0 ? 0 : currentValue / totalValue

  // Tính toán vòng tròn
  const radius = size / 2 - 10
  const circumference = 2 * Math.PI * radius
  const offset = circumference - percentage * circumference

  return (
    <div className="relative">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="relative"
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* Base Circle */}
        <circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={circleStrokeWidth}
        />

        {/* Progress */}
        <circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          stroke="var(--primary)"
          strokeWidth={progressStrokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap={shape}
          className={progressClassName}
        />
      </svg>

      {showLabel && (
        <div className={cn('absolute inset-0 flex flex-col items-center justify-center', labelClassName)}>
          <span className="text-xl font-semibold">
            {renderLabel ? renderLabel(Math.floor(percentage * 100)) : `${Math.floor(percentage * 100)}%`}
          </span>
          {labelTitle && <p className="text-xs text-white">{labelTitle}</p>}
        </div>
      )}
    </div>
  )
}
