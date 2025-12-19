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
import { TOPIC } from '@/constant'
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
          <Calendar className="text-blue-500" size={24} /> Hành trình - Ngày {index + 1}
        </CardTitle>
        <FormField
          control={form.control}
          name={`itinerary.${index}.title`}
          render={({ field }) => (
            <FormItem className="space-y-3 col-span-1 mt-4">
              <Label>Tiêu đề</Label>
              <FormControl>
                <Input {...field} placeholder="Nhập tiêu đề" className="h-12" type="text" />
              </FormControl>
              {form.formState.errors?.itinerary?.[index]?.title && (
                <p className="text-red-500 text-sm">{form.formState.errors?.itinerary?.[index]?.title?.message}</p>
              )}
            </FormItem>
          )}
        />
      </CardHeader>

      <CardContent className="space-y-4">
        {fields.map((_, i) => (
          <div
            className="flex justify-start items-center gap-4 flex-col p-4 rounded-2xl border border-gray-200"
            key={i}
          >
            <div className="flex justify-between items-center w-full">
              <p className="text-base font-bold">Hoạt động {i + 1}</p>
              <Button
                type="button"
                className="bg-red-100 justify-self-end hover:bg-red-200 w-12 h-12"
                onClick={() => remove(i)}
              >
                <AiOutlineDelete className="text-red-600" />
              </Button>
            </div>
            <div className="flex gap-4 items-start w-full">
              <FormField
                control={form.control}
                name={`itinerary.${index}.activities.${i}.time_start`}
                render={({ field }) => (
                  <FormItem className="space-y-3 w-24">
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
                  <FormItem className="space-y-3 w-24">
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
                  <FormItem className="space-y-3">
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="!h-12 w-[150px]">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Food">
                            <IoFastFoodOutline /> Món ăn
                          </SelectItem>
                          <SelectItem value="Attraction">
                            <GrMapLocation /> Điểm tham quan
                          </SelectItem>
                          <SelectItem value="Accommodation">
                            <IoBedOutline /> Nơi lưu trú
                          </SelectItem>
                          <SelectItem value="Festival">
                            <MdOutlineFestival /> Lễ hội
                          </SelectItem>
                          <SelectItem value="Transport">
                            <LuCarFront /> Phương tiện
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
                  <FormItem className="flex-1">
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
          onClick={() => append({ time_start: '', time_end: '', type: TOPIC.FOOD, description: '' })}
          variant="outline"
          className="w-full h-12"
        >
          <HiOutlinePlusSm /> Thêm hoạt động
        </Button>
      </CardContent>
    </Card>
  )
}
