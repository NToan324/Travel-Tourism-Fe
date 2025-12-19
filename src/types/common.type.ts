import React from 'react'

export interface CommonLayoutProps {
  children: React.ReactNode
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  docs: T[]
  pagination: Pagination
}

export interface Pagination {
  totalDocs: number
  limit: number
  page: number
  totalPages: number
  nextPage?: number
}

export interface Session {
  title: string
  content: string
  images: string[]
  _id?: string
}

export interface Image {
  url: string
  public_id?: string
}

export interface avatarPreviewType {
  src: string
  name: string
  size: number
  file?: File
}

export interface SearchParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  name?: string
  category_ids?: string[]
  brand_ids?: string[]
  min_price?: number
  max_price?: number
  ratings?: number
  sort_price?: 'asc' | 'desc'
  sort_name?: 'asc' | 'desc'
  from_date?: string
  to_date?: string
  cityId?: string
  search?: string
}
