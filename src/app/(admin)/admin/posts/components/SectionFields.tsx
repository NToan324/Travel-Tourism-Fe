import { useFieldArray, useFormContext } from 'react-hook-form'
import { AiOutlineDelete } from 'react-icons/ai'

import { Button } from '@/components/ui/button'
import { FormControl, FormField, FormItem } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface SectionFieldsProps {
  className?: string
}

export default function SectionFields({ className }: SectionFieldsProps) {
  const form = useFormContext()

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'sections',
  })

  return (
    <div className={cn('space-y-4', className)}>
      {fields.map((_, i) => (
        <div key={i} className="flex flex-col gap-4 p-4 rounded-2xl border border-gray-200">
          <div className="flex justify-between items-center w-full">
            <p className="text-base font-bold">Nội dung bài viết {i + 1}</p>
            <Button type="button" className="bg-red-100 hover:bg-red-200 w-12 h-12" onClick={() => remove(i)}>
              <AiOutlineDelete className="text-red-600" />
            </Button>
          </div>

          <FormField
            control={form.control}
            name={`sections.${i}.title`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input {...field} placeholder="Tiêu đề nội dung bài viết" className="h-12" />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name={`sections.${i}.title`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value.split(',').map((item) => item.trim()))}
                    placeholder="Danh sách ảnh (cách nhau bằng dấu ,)"
                    className="h-12"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name={`sections.${i}.content`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea {...field} placeholder="Nội dung section" rows={4} className="resize-none" />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      ))}

      <Button
        type="button"
        className="w-full"
        onClick={() =>
          append({
            title: '',
            content: '',
          })
        }
      >
        + Thêm section
      </Button>
    </div>
  )
}
