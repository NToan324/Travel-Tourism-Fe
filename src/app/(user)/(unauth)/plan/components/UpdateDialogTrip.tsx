'use client'

import React, { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { DialogTitle } from '@radix-ui/react-dialog'
import { useFieldArray, useForm } from 'react-hook-form'

import AccommodationCard from '@/app/(user)/(unauth)/plan/schedule-manual/AccommodationCard'
import ActivitiesCard from '@/app/(user)/(unauth)/plan/schedule-manual/ActivitiesCard'
import BasicInformationCard from '@/app/(user)/(unauth)/plan/schedule-manual/BasicInformationCard'
import TipsCard from '@/app/(user)/(unauth)/plan/schedule-manual/TipsCard'
import TripCoverImageUploader, {
  AvatarPreviewType,
} from '@/app/(user)/(unauth)/plan/schedule-manual/TripCoverImageUploader'
import Loading from '@/components/main/loading'
import Preview from '@/components/main/Preview'
import { toastSuccess } from '@/components/main/toastify'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { Form } from '@/components/ui/form'
import { useUpdateSchedule } from '@/hooks/useSchedule'
import { useUploadImage } from '@/hooks/useUpload'
import { scheduleSchema, ScheduleSchema, scheduleValuesDefault } from '@/schemas/schedule.schema'
import { SchedulePayload, ScheduleResponse } from '@/types/schedule.type'
import { generateObjectId } from '@/utils/helpers'

interface UpdateDialogTripProps {
  open: boolean
  setOpen: (open: boolean) => void
  data: ScheduleResponse
}

const UpdateDialogTrip = ({ open, setOpen, data }: UpdateDialogTripProps) => {
  const form = useForm<ScheduleSchema>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: scheduleValuesDefault,
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'itinerary',
  })

  const [avatarPreview, setAvatarPreview] = useState<AvatarPreviewType | null>(null)
  const [initialized, setInitialized] = useState(false)

  const { mutate: updateSchedule, isPending: isPendingUpdateSchedule } = useUpdateSchedule(data._id)
  const { mutateAsync: uploadImage, isPending: isUploadingImage } = useUploadImage()

  const handleSubmit = async (data: ScheduleSchema) => {
    let payload: SchedulePayload = {
      ...data,
      trip_id: generateObjectId(),
      start_date: data.start_date.toISOString(),
      end_date: data.end_date.toISOString(),
      weather_summary: {
        avg_temp: 25,
        condition: 'Đẹp trời',
        notes: ' Đây là ghi chú về thời tiết',
      },
    }

    if (avatarPreview?.file) {
      const uploadedImage = await uploadImage(avatarPreview.file)
      payload = {
        ...payload,
        trip_cover_image: uploadedImage.data.url,
      }
    }

    updateSchedule(payload, {
      onSuccess: () => {
        toastSuccess('Lịch trình đã được cập nhật thành công!')
        form.reset()
        setOpen(false)
        setAvatarPreview(null)
      },
    })
  }

  useEffect(() => {
    form.reset({
      accommodation: data.accommodation,
      duration_days: data.duration_days,
      end_date: new Date(data.end_date),
      itinerary: data.itinerary,
      location: data.location,
      start_date: new Date(data.start_date),
      tips: data.tips,
      trip_cover_image: data.trip_cover_image || '',
      trip_id: data.trip_id,
      weather_summary: data.weather_summary,
    })

    setInitialized(true)
  }, [])

  useEffect(() => {
    if (!initialized) return

    const duration = form.watch('duration_days')
    const currentLength = fields.length

    if (duration > currentLength) {
      for (let i = currentLength; i < duration; i++) {
        append({
          day: i + 1,
          title: `Day ${i + 1}`,
          activities: [],
        })
      }
    }

    if (duration < currentLength) {
      for (let i = currentLength - 1; i >= duration; i--) {
        remove(i)
      }
    }
  }, [initialized, form.watch('duration_days')])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="!max-w-7xl w-full h-[90vh] overscroll-y-auto">
        <Form {...form}>
          <DialogTitle className="text-2xl font-semibold text-center">Cập nhật chuyến đi</DialogTitle>
          <form className="max-h-[500px] md:flex-row flex-col flex gap-8 w-full p-2">
            <div className="overflow-auto grid grid-cols-1 md:grid-cols-2 gap-8 w-full md:w-2/3">
              <TripCoverImageUploader avatarPreview={avatarPreview} setAvatarPreview={setAvatarPreview} />
              <BasicInformationCard />
              <AccommodationCard />
              {fields.map((_, index) => (
                <ActivitiesCard key={index} index={index} />
              ))}

              <TipsCard />
            </div>

            <Preview
              className="flex-1 md:block hidden"
              data={{
                accommodation: form.watch('accommodation'),
                duration_days: form.watch('duration_days'),
                end_date: form.watch('end_date').toISOString(),
                itinerary: form.watch('itinerary'),
                location: form.watch('location'),
                start_date: form.watch('start_date').toISOString(),
                weather_summary: form.watch('weather_summary'),
                tips: form.watch('tips'),
                trip_cover_image: avatarPreview?.src ?? form.watch('trip_cover_image'),
                user_id: '',
                trip_id: '',
              }}
              ItineraryColumn={1}
            />
          </form>
          <DialogFooter>
            <div className="flex justify-end gap-4 w-full">
              <Button
                type="button"
                variant={'outline'}
                className="w-full h-12 max-w-[200px] rounded-full col-span-2 text-black"
                onClick={() => setOpen(false)}
              >
                Hủy
              </Button>
              <Button
                onClick={form.handleSubmit(handleSubmit)}
                disabled={isPendingUpdateSchedule || isUploadingImage}
                type="submit"
                className="w-full bg-blue-600 h-12 max-w-[200px] rounded-full col-span-2 hover:bg-blue-700 text-white"
              >
                Cập nhật lịch trình
                {(isPendingUpdateSchedule || isUploadingImage) && <Loading />}
              </Button>
            </div>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default UpdateDialogTrip
