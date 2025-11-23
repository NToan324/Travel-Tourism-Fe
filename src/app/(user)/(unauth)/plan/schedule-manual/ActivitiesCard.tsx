'use client'

import { Calendar } from 'lucide-react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { AiOutlineDelete } from 'react-icons/ai'
import { GrMapLocation } from 'react-icons/gr'
import { HiOutlinePlusSm } from 'react-icons/hi'
import { IoBedOutline, IoFastFoodOutline } from 'react-icons/io5'
import { LuCarFront } from 'react-icons/lu'
import { MdOutlineFestival } from 'react-icons/md'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormControl, FormField, FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PLACE } from '@/constant'
import { ScheduleSchema } from '@/schemas/schedule.schema'

export default function ActivitiesCard({ index }: { index: number }) {
  const form = useFormContext<ScheduleSchema>()
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `itinerary.${index}.activities`,
  })

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="text-blue-500" size={24} /> Itinerary - Day {index + 1}
        </CardTitle>
        <FormField
          control={form.control}
          name={`itinerary.${index}.title`}
          render={({ field }) => (
            <FormItem className="space-y-3 col-span-1 mt-4">
              <Label>Title</Label>
              <FormControl>
                <Input {...field} placeholder="Enter your title" className="h-12" type="text" />
              </FormControl>
              {form.formState.errors?.itinerary?.[index]?.title && (
                <p className="text-red-500 text-sm">{form.formState.errors?.itinerary?.[index]?.title?.message}</p>
              )}
            </FormItem>
          )}
        />
      </CardHeader>

      <CardContent className="space-y-4">
        {fields.map((field, i) => (
          <div
            className="flex justify-start items-center gap-4 flex-col p-4 rounded-2xl border border-gray-200"
            key={i}
          >
            <div className="flex justify-between items-center w-full">
              <p className="text-base font-bold">Activity {i + 1}</p>
              <Button
                type="button"
                className="bg-red-100 justify-self-end hover:bg-red-200 w-12 h-12"
                onClick={() => remove(i)}
              >
                <AiOutlineDelete className="text-red-600" />
              </Button>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-4 items-start w-full">
              <FormField
                control={form.control}
                name={`itinerary.${index}.activities.${i}.time_start`}
                render={({ field }) => (
                  <FormItem className="space-y-3 col-span-1">
                    <FormControl>
                      <Input {...field} className="h-12" type="time" />
                    </FormControl>
                    {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.time_start && (
                      <p className="text-red-500 text-sm">
                        {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.time_start?.message}
                      </p>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name={`itinerary.${index}.activities.${i}.time_end`}
                render={({ field }) => (
                  <FormItem className="space-y-3 col-span-1">
                    <FormControl>
                      <Input {...field} className="h-12" type="time" />
                    </FormControl>
                    {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.time_end && (
                      <p className="text-red-500 text-sm">
                        {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.time_end?.message}
                      </p>
                    )}
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`itinerary.${index}.activities.${i}.type`}
                render={({ field }) => (
                  <FormItem className="space-y-3 col-span-1">
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full !h-12">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Food">
                            <IoFastFoodOutline /> Food
                          </SelectItem>
                          <SelectItem value="Attraction">
                            <GrMapLocation /> Attraction
                          </SelectItem>
                          <SelectItem value="Accommodation">
                            <IoBedOutline /> Stay
                          </SelectItem>
                          <SelectItem value="Festival">
                            <MdOutlineFestival /> Festival
                          </SelectItem>
                          <SelectItem value="Transport">
                            <LuCarFront /> Transport
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.type && (
                      <p className="text-red-500 text-sm">
                        {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.type?.message}
                      </p>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name={`itinerary.${index}.activities.${i}.description`}
                render={({ field }) => (
                  <FormItem className="col-span-full md:col-span-3">
                    <FormControl>
                      <Input {...field} placeholder="Description" className="h-12" />
                    </FormControl>
                    {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.description && (
                      <p className="text-red-500 text-sm">
                        {form.formState.errors?.itinerary?.[index]?.activities?.[i]?.description?.message}
                      </p>
                    )}
                  </FormItem>
                )}
              />
            </div>
          </div>
        ))}

        {/* Add button */}
        <Button
          type="button"
          onClick={() => append({ time_start: '', time_end: '', type: PLACE.FOOD, description: '' })}
          variant="outline"
          className="w-full h-12"
        >
          <HiOutlinePlusSm /> Add activity
        </Button>
      </CardContent>
    </Card>
  )
}
