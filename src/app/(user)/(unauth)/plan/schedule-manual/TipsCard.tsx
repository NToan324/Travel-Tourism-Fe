'use client'

import { useFormContext } from 'react-hook-form'
import { AiOutlineDelete } from 'react-icons/ai'
import { HiOutlinePlusSm } from 'react-icons/hi'
import { MdOutlineTipsAndUpdates } from 'react-icons/md'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormControl, FormField, FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ScheduleSchema } from '@/schemas/schedule.schema'

export default function TipsCard() {
  const form = useFormContext<ScheduleSchema>()

  const tips = form.watch('tips') || []
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <MdOutlineTipsAndUpdates className="text-blue-500" size={24} /> Lời khuyên / Mẹo du lịch
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, i) => (
          <div className="flex justify-between items-center gap-2" key={i}>
            <FormField
              control={form.control}
              name={`tips.${i}`}
              render={({ field }) => (
                <FormItem className="space-y-3 w-full">
                  <FormControl>
                    <Input {...field} className="h-12" placeholder="e.g. Mang theo áo mưa nhẹ" value={tip} />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button
              type="button"
              className="bg-red-100 hover:bg-red-200 w-12 h-12"
              onClick={() =>
                form.setValue(
                  'tips',
                  tips.filter((_, index) => index !== i)
                )
              }
            >
              <AiOutlineDelete className="text-red-600" />
            </Button>
          </div>
        ))}

        <Button type="button" variant="outline" className="h-12" onClick={() => form.setValue('tips', [...tips, ''])}>
          <HiOutlinePlusSm /> Thêm lời khuyên / mẹo du lịch
        </Button>
      </CardContent>
    </Card>
  )
}
