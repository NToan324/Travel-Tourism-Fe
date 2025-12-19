import { addDays } from 'date-fns'
import { z } from 'zod'

import { TOPIC } from '@/constant'

const ActivitySchema = z.object({
  time_start: z.string().regex(/^\d{2}:\d{2}$/, 'Định dạng thời gian bắt đầu không hợp lệ (HH:MM)'),
  time_end: z.string().regex(/^\d{2}:\d{2}$/, 'Định dạng thời gian kết thúc không hợp lệ (HH:MM)'),
  description: z.string().nonempty('Mô tả là bắt buộc'),
  type: z.enum(TOPIC),
})

const ItinerarySchema = z.object({
  day: z.number().int().positive('Ngày phải là số nguyên dương'),
  title: z.string().nonempty('Tiêu đề là bắt buộc'),
  activities: z.array(ActivitySchema).min(1, 'Mỗi ngày phải có ít nhất một hoạt động'),
})

const WeatherSummarySchema = z.object({
  avg_temp: z.number(),
  condition: z.string(),
  notes: z.string().optional(),
})

const AccommodationSchema = z.object({
  name: z.string().nonempty('Vui lòng nhập tên chỗ ở'),
  address: z.string().nonempty('Vui lòng nhập địa chỉ chỗ ở'),
  price_range: z.string().nonempty('Vui lòng nhập khoảng giá chỗ ở'),
  notes: z.string().optional(),
})

export const scheduleSchema = z.object({
  trip_id: z.string().optional(),
  trip_cover_image: z.string().optional(),
  location: z.string().nonempty('Địa điểm không được để trống'),
  duration_days: z.number().int().positive('Thời gian phải là số dương'),
  start_date: z.date('Ngày bắt đầu là bắt buộc'),
  end_date: z.date('Ngày kết thúc là bắt buộc'),
  weather_summary: WeatherSummarySchema.nonoptional(),
  accommodation: AccommodationSchema.nonoptional(),
  itinerary: z.array(ItinerarySchema).min(1, 'Ít nhất phải có một ngày trong hành trình'),

  tips: z.array(z.string()).optional(),
})

export const scheduleValuesDefault: ScheduleSchema = {
  accommodation: {
    name: '',
    address: '',
    price_range: '',
    notes: '',
  },
  duration_days: 1,
  start_date: new Date(),
  end_date: addDays(new Date(), 0),
  location: '',
  tips: [''],
  itinerary: [
    {
      title: 'Day 1',
      day: 1,
      activities: [
        {
          description: '',
          time_end: '',
          time_start: '',
          type: TOPIC.ACCOMMODATION,
        },
      ],
    },
  ],
  trip_id: '',
  trip_cover_image: '',
  weather_summary: { avg_temp: 0, condition: '', notes: '' },
}

export type ScheduleSchema = z.infer<typeof scheduleSchema>
