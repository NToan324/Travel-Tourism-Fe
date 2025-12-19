import React from 'react'
import Skeleton from 'react-loading-skeleton'

import { TableCell, TableRow } from '@/components/ui/table'

interface RowTableSkeletonProps {
  rows?: number
  columns?: number
}

const RowTableSkeleton = ({ rows = 10, columns = 5 }: RowTableSkeletonProps) => {
  return Array.from({ length: rows }).map((_, index) => (
    <TableRow key={index}>
      {Array.from({ length: columns }).map((_, colIndex) => (
        <TableCell key={colIndex}>
          <Skeleton baseColor="#e5e7eb" highlightColor="#f3f4f6" className="mb-2" width="100%" height={28} />
        </TableCell>
      ))}
    </TableRow>
  ))
}

export default RowTableSkeleton
