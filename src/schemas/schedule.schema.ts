import { addDays } from 'date-fns'
import { z } from 'zod'

import { PLACE } from '@/constant'

const ActivitySchema = z.object({
  time_start: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time_start format (HH:MM)'),
  time_end: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time_end format (HH:MM)'),
  description: z.string().nonempty('Description is required'),
  type: z.enum(PLACE),
})

const ItinerarySchema = z.object({
  day: z.number().int().positive('Day must be a positive integer'),
  title: z.string().nonempty('Title is required'),
  activities: z.array(ActivitySchema).min(1, 'Each day must have at least one activity'),
})

const WeatherSummarySchema = z.object({
  avg_temp: z.number(),
  condition: z.string(),
  notes: z.string().optional(),
})

const AccommodationSchema = z.object({
  name: z.string().nonempty('Please enter accommodation name'),
  address: z.string().nonempty('Please enter accommodation address'),
  price_range: z.string().nonempty('Please enter price range'),
  notes: z.string().optional(),
})

export const scheduleSchema = z.object({
  trip_id: z.string().optional(),
  trip_cover_image: z.string().optional(),
  location: z.string().nonempty('Location is required'),
  duration_days: z.number().int().positive('Duration must be positive'),
  start_date: z.date('Start date is required'),
  end_date: z.date('End date is required'),
  weather_summary: WeatherSummarySchema.nonoptional(),
  accommodation: AccommodationSchema.nonoptional(),
  itinerary: z.array(ItinerarySchema).min(1, 'At least one itinerary day is required'),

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
          type: PLACE.ACCOMMODATION,
        },
      ],
    },
  ],
  trip_id: '',
  trip_cover_image: '',
  weather_summary: { avg_temp: 0, condition: '', notes: '' },
}

export type ScheduleSchema = z.infer<typeof scheduleSchema>
