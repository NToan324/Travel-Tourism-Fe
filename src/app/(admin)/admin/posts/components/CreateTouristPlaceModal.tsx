import SectionFields from '@admin/admin/posts/components/SectionFields'
import { zodResolver } from '@hookform/resolvers/zod'
import { DialogTrigger } from '@radix-ui/react-dialog'
import { Plus } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/components/main/multi-select'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { TOPIC } from '@/constant'

const sectionSchema = z.object({
  title: z.string().nonempty('Section title is required'),
  content: z.string().nonempty('Section content is required'),
  images: z.array(z.string().url()).optional(),
})

export const createPlaceSchema = z.object({
  type: z.enum(TOPIC).optional(),
  city_id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  image_urls: z.array(z.string()).optional(),
  opening_hours: z.string().optional(),
  sections: z.array(sectionSchema).optional(),

  // FOOD
  price_range: z.string().optional(),
  menu: z
    .array(
      z.object({
        item: z.string(),
        price: z.string(),
      })
    )
    .optional(),
  specialties: z.array(z.string()).optional(),

  // FESTIVAL
  event_date: z.string().optional(),
  event_location: z.string().optional(),

  // RELATED
  related_posts: z.array(z.string()).optional(),
})

export type CreatePlaceFormType = z.infer<typeof createPlaceSchema>

interface CreateTouristPlaceFormProps {
  open: boolean
  setOpen: (open: boolean) => void
  onCreate: () => void
}

export default function CreateTouristPlaceForm({ open, setOpen }: CreateTouristPlaceFormProps) {
  const form = useForm<CreatePlaceFormType>({
    resolver: zodResolver(createPlaceSchema),
    defaultValues: {
      city_id: '',
      name: '',
    },
  })

  const related_posts_options = [
    { value: 'post1', label: 'Bài viết 1' },
    { value: 'post2', label: 'Bài viết 2' },
    { value: 'post3', label: 'Bài viết 3' },
  ]

  const type = form.watch('type')

  return (
    <Form {...form}>
      <form>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus size={18} className="mr-2" />
              Thêm bài viết
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl! h-[80vh]">
            <DialogHeader className="max-h-[90vh]! overflow-y-auto p-4">
              <DialogTitle>Thêm địa điểm du lịch</DialogTitle>
              <div className="grid grid-cols-2 gap-6 mt-4">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Phân loại</FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full h-12!">
                          <SelectValue placeholder="Chọn phân loại" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={TOPIC.FOOD}>Món ăn</SelectItem>
                          <SelectItem value={TOPIC.ATTRACTION}>Điểm tham quan</SelectItem>
                          <SelectItem value={TOPIC.FESTIVAL}>Lễ hội</SelectItem>
                          <SelectItem value={TOPIC.ACCOMMODATION}>Khách sạn</SelectItem>
                          <SelectItem value={TOPIC.GENERAL}>Chung</SelectItem>
                          <SelectItem value={TOPIC.TIPS}>Mẹo</SelectItem>
                          <SelectItem value={TOPIC.TRANSPORT}>Phương tiện</SelectItem>
                          <SelectItem value={TOPIC.PLAN}>Kế hoạch</SelectItem>
                          <SelectItem value={TOPIC.RESTAURANT}>Nhà hàng</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city_id"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Thành phố</FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full h-12!">
                          <SelectValue placeholder="Chọn thành phố" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Thành phố Hồ Chí Minh">Thành phố Hồ Chí Minh</SelectItem>
                          <SelectItem value="Hà Nội">Hà Nội</SelectItem>
                          <SelectItem value="Đà Nẵng">Đà Nẵng</SelectItem>
                          <SelectItem value="Cần Thơ">Cần Thơ</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="col-span-2 space-y-1">
                      <FormLabel>Tên địa điểm</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Nhập tên địa điểm" className="h-12" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-1 col-span-2">
                      <FormLabel>Mô tả</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={4} className="resize-none" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="opening_hours"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Giờ mở cửa</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          placeholder={new Date().toISOString().split('T')[0]}
                          className="h-12"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="image_urls"
                  render={({ field }) => (
                    <FormItem className="col-span-2 space-y-1">
                      <FormLabel>Danh sách ảnh (cách nhau bằng dấu ,)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="https://img1.jpg, https://img2.jpg"
                          value={field.value?.join(', ') || ''}
                          onChange={(e) => field.onChange(e.target.value.split(',').map((i) => i.trim()))}
                          rows={2}
                          className="resize-none"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <SectionFields className="col-span-2" />
                {type === TOPIC.FOOD && (
                  <>
                    <FormField
                      control={form.control}
                      name="price_range"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Khoảng giá</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="20k - 50k" className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="menu"
                      render={({ field }) => (
                        <FormItem className="col-span-2 space-y-1">
                          <FormLabel>Menu (Tên|Giá — mỗi món 1 dòng)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Bún bò|30000"
                              value={field.value?.map((m) => `${m.item}|${m.price}`).join('\n') || ''}
                              onChange={(e) =>
                                field.onChange(
                                  e.target.value.split('\n').map((line) => {
                                    const [item, price] = line.split('|')
                                    return { item: item?.trim(), price: price?.trim() }
                                  })
                                )
                              }
                              rows={4}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="specialties"
                      render={({ field }) => (
                        <FormItem className="col-span-2 space-y-1">
                          <FormLabel>Đặc sản (cách nhau bằng dấu ,)</FormLabel>
                          <FormControl>
                            <Input
                              value={field.value?.join(', ') || ''}
                              onChange={(e) => field.onChange(e.target.value.split(',').map((i) => i.trim()))}
                              className="h-12"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </>
                )}
                {type === TOPIC.FESTIVAL && (
                  <>
                    <FormField
                      control={form.control}
                      name="event_date"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Ngày diễn ra</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="event_location"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Địa điểm tổ chức</FormLabel>
                          <FormControl>
                            <Input {...field} className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </>
                )}
                <FormField
                  control={form.control}
                  name="related_posts"
                  render={({ field }) => (
                    <FormItem className="space-y-1 col-span-2">
                      <FormLabel>Bài viết liên quan</FormLabel>
                      <FormControl>
                        <MultiSelect values={field.value} onValuesChange={field.onChange}>
                          <MultiSelectTrigger className="w-full h-12!">
                            <MultiSelectValue placeholder="Chọn bài viết" />
                          </MultiSelectTrigger>
                          <MultiSelectContent search>
                            <MultiSelectGroup>
                              {related_posts_options.map((item) => (
                                <MultiSelectItem key={item.value} value={item.value} badgeLabel={item.label}>
                                  {item.label}
                                </MultiSelectItem>
                              ))}
                            </MultiSelectGroup>
                          </MultiSelectContent>
                        </MultiSelect>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </DialogHeader>
            <DialogFooter>
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Hủy
                </Button>
                <Button type="button">Tạo địa điểm</Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    </Form>
  )
}
