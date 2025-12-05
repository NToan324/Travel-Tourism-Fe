'use client'

import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm } from 'react-hook-form'

import AccommodationCard from '@/app/(user)/(unauth)/plan/schedule-manual/AccommodationCard'
import ActivitiesCard from '@/app/(user)/(unauth)/plan/schedule-manual/ActivitiesCard'
import BasicInformationCard from '@/app/(user)/(unauth)/plan/schedule-manual/BasicInformationCard'
import TipsCard from '@/app/(user)/(unauth)/plan/schedule-manual/TipsCard'
import TripCoverImageUploader, {
  AvatarPreviewType,
} from '@/app/(user)/(unauth)/plan/schedule-manual/TripCoverImageUploader'
import { PlanLayout } from '@/components/layout/plan'
import Loading from '@/components/main/loading'
import Preview from '@/components/main/Preview'
import { toastSuccess } from '@/components/main/toastify'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useCreateManualSchedule } from '@/hooks/useSchedule'
import { useUploadImage } from '@/hooks/useUpload'
import { scheduleSchema, ScheduleSchema, scheduleValuesDefault } from '@/schemas/schedule.schema'
import { SchedulePayload } from '@/types/schedule.type'
import { generateObjectId } from '@/utils/helpers'

export default function ManualSchedulePage() {
  const form = useForm<ScheduleSchema>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: scheduleValuesDefault,
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'itinerary',
  })

  const [avatarPreview, setAvatarPreview] = useState<AvatarPreviewType | null>(null)

  const { mutate: createSchedule, isPending: isPendingCreateSchedule } = useCreateManualSchedule()
  const { mutateAsync: uploadImage, isPending: isUploadingImage } = useUploadImage()

  const handleSubmit = async (data: ScheduleSchema) => {
    let payload: SchedulePayload = {
      ...data,
      trip_id: generateObjectId(),
      start_date: data.start_date.toISOString(),
      end_date: data.end_date.toISOString(),
      weather_summary: {
        avg_temp: 25,
        condition: 'This is condition',
        notes: ' This is notes',
      },
    }

    if (avatarPreview?.file) {
      const uploadedImage = await uploadImage(avatarPreview.file)
      payload = {
        ...payload,
        trip_cover_image: uploadedImage.data.url,
      }
    }

    createSchedule(payload, {
      onSuccess: () => {
        toastSuccess('Schedule created successfully!')
        form.reset()
        setAvatarPreview(null)
      },
    })
  }

  useEffect(() => {
    const duration = form.getValues('duration_days')
    const currentLength = fields.length

    if (duration > currentLength) {
      for (let i = currentLength; i < duration; i++) {
        append({
          day: i + 1,
          title: `Ngày ${i + 1}`,
          activities: [],
        })
      }
    }

    if (duration < currentLength) {
      for (let i = currentLength - 1; i >= duration; i--) {
        remove(i)
      }
    }
  }, [form.watch('duration_days')])

  return (
    <PlanLayout>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="min-h-screen lg:flex-row flex-col justify-between flex gap-8 w-full"
        >
          <div className="flex-1 lg:overflow-auto grid grid-cols-2 gap-8 w-full lg:w-2/3">
            <TripCoverImageUploader avatarPreview={avatarPreview} setAvatarPreview={setAvatarPreview} />
            <BasicInformationCard />
            <AccommodationCard />
            {fields.map((_, index) => (
              <ActivitiesCard key={index} index={index} />
            ))}

            <TipsCard />

            <Button
              disabled={isPendingCreateSchedule || isUploadingImage}
              type="submit"
              className="w-full bg-blue-600 h-12 rounded-full col-span-2 hover:bg-blue-700 text-white"
            >
              Tạo lịch trình
              {(isPendingCreateSchedule || isUploadingImage) && <Loading />}
            </Button>
          </div>

          <Preview
            className="flex-1 min-w-[300px] max-w-[400px] lg:block hidden"
            data={{
              accommodation: form.watch('accommodation'),
              duration_days: form.watch('duration_days'),
              end_date: form.watch('end_date').toISOString(),
              itinerary: form.watch('itinerary'),
              location: form.watch('location'),
              start_date: form.watch('start_date').toISOString(),
              weather_summary: form.watch('weather_summary'),
              tips: form.watch('tips'),
              user_id: '',
              trip_id: '',
              trip_cover_image: avatarPreview?.src ?? '',
            }}
            ItineraryColumn={1}
          />
        </form>
      </Form>
    </PlanLayout>
  )
}
