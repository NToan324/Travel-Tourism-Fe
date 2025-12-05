'use client'

import { BedDouble } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormControl, FormField, FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ScheduleSchema } from '@/schemas/schedule.schema'

export default function AccommodationCard() {
  const form = useFormContext<ScheduleSchema>()
  return (
    <Card className="col-span-2 md:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <BedDouble className="text-blue-500" size={24} /> Nơi lưu trú
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name="accommodation.name"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormControl>
                <Input {...field} className="h-12" placeholder="Tên khách sạn" />
              </FormControl>
              {form.formState.errors.accommodation?.name && (
                <p className="text-red-500 text-sm">{form.formState.errors.accommodation.name.message}</p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="accommodation.address"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormControl>
                <Input {...field} className="h-12" placeholder="Địa chỉ" />
              </FormControl>
              {form.formState.errors.accommodation?.address && (
                <p className="text-red-500 text-sm">{form.formState.errors.accommodation.address.message}</p>
              )}
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="accommodation.price_range"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormControl>
                <Input {...field} className="h-12" placeholder="Khoảng giá" />
              </FormControl>
              {form.formState.errors.accommodation?.price_range && (
                <p className="text-red-500 text-sm">{form.formState.errors.accommodation.price_range.message}</p>
              )}
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="accommodation.notes"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormControl>
                <Textarea {...field} placeholder="Ghi chú" />
              </FormControl>
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}
