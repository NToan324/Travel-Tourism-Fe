import moment from 'moment-timezone'

import { Activity, ScheduleResponse } from '@/types/schedule.type'

export interface formatActivityToEventParams {
  trip: ScheduleResponse
  dayIndex: number
  activity: Activity
}

export interface GoogleCalendarEvent {
  summary: string
  location: string
  description: string
  start: {
    dateTime: string
    timeZone: string
  }
  end: {
    dateTime: string
    timeZone: string
  }
}

export function formatActivityToEvent({ trip, dayIndex, activity }: formatActivityToEventParams) {
  const dayStart = moment(trip.start_date).add(dayIndex, 'days')

  const startDateTime = moment.tz(
    `${dayStart.format('YYYY-MM-DD')} ${activity.time_start}`,
    'YYYY-MM-DD HH:mm',
    'Asia/Ho_Chi_Minh'
  )

  const endDateTime = moment.tz(
    `${dayStart.format('YYYY-MM-DD')} ${activity.time_end}`,
    'YYYY-MM-DD HH:mm',
    'Asia/Ho_Chi_Minh'
  )

  return {
    summary: activity.type + ' - ' + trip.location,
    location: trip.location,
    description: activity.description,
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: 'Asia/Ho_Chi_Minh',
    },
    end: {
      dateTime: endDateTime.toISOString(),
      timeZone: 'Asia/Ho_Chi_Minh',
    },
  }
}

export function convertTripToGoogleEvents(trip: ScheduleResponse) {
  const events: GoogleCalendarEvent[] = []

  trip.itinerary.forEach((day, idx) => {
    day.activities.forEach((activity) => {
      const event = formatActivityToEvent({
        trip,
        dayIndex: idx,
        activity,
      })
      events.push(event)
    })
  })

  return events
}
