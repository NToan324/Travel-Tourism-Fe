'use client'

import { useEffect } from 'react'
import { addDays, format } from 'date-fns'
import { CalendarIcon, MapPin } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormControl, FormField, FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { ScheduleSchema } from '@/schemas/schedule.schema'

interface BasicInformationCardProps {
  className?: string
}

export default function BasicInformationCard({ className }: BasicInformationCardProps) {
  const form = useFormContext<ScheduleSchema>()

  useEffect(() => {
    const duration = form.watch('duration_days')
    const startDate = form.watch('start_date')
    const endDate = addDays(startDate, duration - 1)
    form.setValue('end_date', endDate)
  }, [form.watch('duration_days'), form.watch('start_date')])

  return (
    <Card className="col-span-2 md:col-span-1">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <MapPin className="text-blue-500" size={24} /> Basic Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className={cn('grid md:grid-cols-2 grid-cols-1 items-start gap-4', className)}>
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <Label>Destination</Label>
                <FormControl>
                  <Input {...field} className="h-12" placeholder="e.g. Đà Nẵng" />
                </FormControl>
                {form.formState.errors.location && (
                  <p className="text-red-500 text-sm">{form.formState.errors.location.message}</p>
                )}
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="duration_days"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <Label>Duration (days)</Label>
                <FormControl>
                  <Input
                    {...field}
                    className="h-12"
                    type="number"
                    min={1}
                    max={30}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                {form.formState.errors.duration_days && (
                  <p className="text-red-500 text-sm">{form.formState.errors.duration_days.message}</p>
                )}
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col gap-4">
          <FormField
            control={form.control}
            name="start_date"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <Label>Start Date</Label>
                <FormControl>
                  <Popover>
                    <PopoverTrigger disabled={form.getValues('duration_days') <= 0} asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal h-12">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value ? format(field.value, 'PPP') : <span>Pick date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                    </PopoverContent>
                  </Popover>
                </FormControl>
                {form.formState.errors.start_date && (
                  <p className="text-red-500 text-sm">{form.formState.errors.start_date.message}</p>
                )}
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="end_date"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <Label>End Date</Label>
                <FormControl>
                  <Popover>
                    <PopoverTrigger disabled={true} asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal h-12">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value ? format(field.value, 'PPP') : <span>Pick date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar {...field} mode="single" selected={field.value} />
                    </PopoverContent>
                  </Popover>
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      </CardContent>
    </Card>
  )
}
