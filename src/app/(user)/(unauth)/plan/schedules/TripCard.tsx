import Image from 'next/image'
import { CalendarDays, Clock, Thermometer } from 'lucide-react'
import { LuHotel } from 'react-icons/lu'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScheduleResponse } from '@/types/schedule.type'
import { convertStringToDate } from '@/utils/helpers'

interface TripCardProps {
  data: ScheduleResponse
  handleViewTrip: (trip: ScheduleResponse) => void
  handleEditTrip: (trip: ScheduleResponse) => void
}

const TripCard = ({ data, handleViewTrip, handleEditTrip }: TripCardProps) => {
  return (
    <Card key={data._id} className="overflow-hidden rounded-3xl border shadow-sm hover:shadow-md transition pt-0">
      <div className="relative h-40 w-full">
        <Image
          src={data.trip_cover_image || '/images/beach.jpg'}
          alt={data.location}
          fill
          className="object-cover absolute"
        />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-800 line-clamp-1">
          {data.itinerary.map((item) => item.title).join(' ')}
        </CardTitle>
        <p className="text-sm text-gray-500">{data.location}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <CalendarDays size={15} className="shrink-0" />
          <span>
            {convertStringToDate(data.start_date)} → {convertStringToDate(data.end_date)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock size={15} className="shrink-0" /> {data.duration_days} days
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Thermometer size={15} className="shrink-0" /> {data.weather_summary.avg_temp}°C –
          {data.weather_summary.condition}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <LuHotel size={15} className="shrink-0" /> {data.accommodation.name || 'No specific accommodation'}
        </div>

        <div className="flex justify-between items-center gap-3 pt-3">
          <Button
            onClick={() => handleViewTrip(data)}
            variant="outline"
            className="text-blue-600 flex-1 border-blue-500 hover:text-blue-700 hover:bg-transparent"
          >
            View Details
          </Button>
          <Button
            onClick={() => handleEditTrip(data)}
            variant="default"
            className="text-white flex-1 border-blue-500 hover:bg-blue-600"
          >
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default TripCard
