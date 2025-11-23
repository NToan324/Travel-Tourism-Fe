import { format, formatDistance, formatRelative } from 'date-fns'
import { vi } from 'date-fns/locale/vi'

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price).replace('₫', 'VND')
}

export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

export const formatDateTime = (date: Date) => {
  const formatTime = date.toLocaleDateString('vi-VN', {
    year: 'numeric',
    day: '2-digit',
    month: '2-digit',
  })
  const year = formatTime.split('/')[2]
  const month = formatTime.split('/')[1]
  const day = formatTime.split('/')[0]
  return `${year}-${month}-${day}`
}

export const convertStringToDate = (dateString: string) => {
  return format(new Date(dateString), 'dd/MM/yyyy')
}

export const convertByteToMB = (bytes: number) => {
  if (typeof bytes === 'number') {
    return (bytes / 1048576).toFixed(2)
  }
  return bytes
}

export const formatDateWithSuffix = (date: string) => {
  return formatDistance(new Date(date), new Date(), { addSuffix: true })
}

export const formatDateRelative = (date: string) => {
  return formatRelative(new Date(date), new Date(), { locale: vi })
}

export const formatTimeSecondToMinute = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

export const slugify = (str: string) => {
  return str
    .normalize('NFD') // tách dấu tiếng Việt
    .replace(/[\u0300-\u036f]/g, '') // xoá dấu
    .replace(/[^a-zA-Z0-9\s-]/g, '') // xoá ký tự đặc biệt
    .trim() // xoá khoảng trắng đầu/cuối
    .toLowerCase() // về lowercase
    .replace(/\s+/g, '-') // thay khoảng trắng bằng -
    .replace(/-+/g, '-') // xoá bớt dấu - dư
}

export function generateObjectId() {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
}

export function normalizeResponse(answer: any) {
  // Nếu là object và có 2 field message & data → OK
  if (typeof answer === 'object' && answer.message) {
    return {
      message: answer.message,
      data: answer.data ?? null,
    }
  }

  // Nếu là string → thử parse JSON
  if (typeof answer === 'string') {
    try {
      const parsed = JSON.parse(answer)
      // Nếu parse được JSON đúng format
      if (parsed.message) {
        return {
          message: parsed.message,
          data: parsed.data ?? null,
        }
      }
    } catch (e) {
      // Không parse được → fallback JSON
      return {
        message: answer.trim(),
        data: null,
      }
    }
  }

  // Trường hợp bất thường
  return {
    message: String(answer).trim(),
    data: null,
  }
}
