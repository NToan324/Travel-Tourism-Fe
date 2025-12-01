'use client'

import { useCallback, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDropzone } from 'react-dropzone'
import { useForm } from 'react-hook-form'
import { FaFileAlt, FaFilePdf, FaFileWord } from 'react-icons/fa'
import { FiPlus } from 'react-icons/fi'
import { IoIosClose } from 'react-icons/io'
import { LuCheck } from 'react-icons/lu'
import { MdOutlineCloudUpload } from 'react-icons/md'
import z from 'zod'

import { toastError } from '@/components/main/toastify'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Form, FormField, FormItem } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { convertByteToMB } from '@/utils/helpers'

interface DialogUploadDocumentProps {
  open: boolean
  setOpen: (open: boolean) => void
}

const ragDocumentSchema = z.object({
  filename: z.string().min(1, 'File bắt buộc'),
  category: z.string().min(1, 'Chọn category'),
  region: z.string().min(1, 'Chọn thành phố'),
  description: z.string().optional(),
})

export function DialogUploadDocument({ open, setOpen }: DialogUploadDocumentProps) {
  const form = useForm<z.infer<typeof ragDocumentSchema>>({
    resolver: zodResolver(ragDocumentSchema),
    defaultValues: {
      filename: '',
      category: '',
      region: '',
      description: '',
    },
  })

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [progress, setProgress] = useState<number>(0)

  const getFileIcon = (file: File | null) => {
    if (!file) return null
    if (file.name.endsWith('.pdf'))
      return (
        <div className="px-1 py-2 border-[0.5px] border-red-400 rounded-[8px] flex justify-center items-center bg-red-50">
          <FaFilePdf size={36} className="text-red-500" />
        </div>
      )
    if (file.name.endsWith('.doc') || file.name.endsWith('.docx'))
      return (
        <div className="px-1 py-2 border-[0.5px] border-blue-400 rounded-[8px] flex justify-center items-center bg-blue-50">
          <FaFileWord size={36} className="text-blue-500" />
        </div>
      )
    return (
      <div className="px-1 py-2 border-[0.5px] border-gray-400 rounded-[8px] flex justify-center items-center bg-gray-50">
        <FaFileAlt size={36} className="text-gray-500" />
      </div>
    )
  }

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        const f = acceptedFiles[0]
        setSelectedFile(f)
        form.setValue('filename', f.name)

        // mock upload progress
        setProgress(0)
        const interval = setInterval(() => {
          setProgress((p) => {
            if (p >= 100) {
              clearInterval(interval)
              return 100
            }
            return p + 8
          })
        }, 120)
      } else {
        toastError('Vui lòng chọn file hợp lệ')
      }
    },
    [form]
  )

  const removeFile = () => {
    setSelectedFile(null)
    form.setValue('filename', '')
    setProgress(0)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    multiple: false,
    maxSize: 50 * 1024 * 1024,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/markdown': ['.md'],
      'text/html': ['.html'],
    },
  })

  const handleSubmit = async (data: z.infer<typeof ragDocumentSchema>) => {
    if (!selectedFile) {
      toastError('Chưa có file nào được chọn')
      return
    }

    const formData = new FormData()
    formData.append('file', selectedFile)
    formData.append('category', data.category)
    formData.append('region', data.region)
    formData.append('description', data.description ?? '')

    setSelectedFile(null)
    form.reset()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogTrigger asChild>
            <Button className="bg-blue-admin-primary h-12 rounded-xl text-white gap-2">
              <FiPlus /> Thêm tài liệu
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[825px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Tải tệp lên</DialogTitle>
              <Label className="text-black/50 font-normal leading-5">
                Lưu ý: Hệ thống chỉ tiếp nhận tệp PDF, DOC/DOCX, TXT, MD và HTML. Các định dạng khác sẽ bị từ chối.
              </Label>
            </DialogHeader>

            {/* GRID 2 CỘT */}
            <div className="grid grid-cols-2 gap-6">
              {/*  LEFT SIDE: UPLOAD   */}
              <div>
                <div
                  {...getRootProps()}
                  className="border-2 border-dashed flex h-40 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl mt-2 border-gray-300"
                >
                  <MdOutlineCloudUpload className="text-gray-500" size={36} />
                  <input {...getInputProps()} />

                  {isDragActive ? (
                    <p>Kéo thả vào đây...</p>
                  ) : (
                    <p className="text-sm text-gray-700">
                      Kéo & thả hoặc <span className="text-blue-600">chọn file</span>
                    </p>
                  )}
                  <p className="text-xs text-gray-400">Tối đa 5MB</p>
                </div>

                {selectedFile && (
                  <div className="flex items-center gap-3 mt-4 p-3 border rounded-lg">
                    {getFileIcon(selectedFile)}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{selectedFile.name}</p>
                      <p className="text-xs text-gray-500">{convertByteToMB(selectedFile.size)} MB</p>

                      {/* progress bar */}
                      <div className="h-2 bg-gray-200 rounded-full mt-2">
                        <div
                          className="h-2 bg-blue-600 rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      {progress < 100 ? (
                        <p className="text-xs text-gray-500 mt-1">Đang tải lên... {progress}%</p>
                      ) : (
                        <div className="flex justify-start gap-2 items-center mt-1">
                          <p className="text-xs text-gray-500 mt-1">
                            {progress < 100 ? 'Đang tải lên...' : 'Hoàn thành'}
                          </p>
                          <LuCheck size={16} className="text-green-500" />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full cursor-pointer"
                      onClick={removeFile}
                    >
                      <IoIosClose size={20} />
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT SIDE: FORM */}
              <div className="flex flex-col gap-4">
                {/* CATEGORY */}
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <Label>Phân loại</Label>
                      <Select onValueChange={field.onChange}>
                        <SelectTrigger className="rounded-xl mt-2 text-gray-600 border w-full !h-12">
                          <SelectValue placeholder="Chọn category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="travel">Travel</SelectItem>
                          <SelectItem value="food">Food</SelectItem>
                          <SelectItem value="faq">FAQ</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                {/* REGION */}
                <FormField
                  control={form.control}
                  name="region"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <Label>Khu vực</Label>
                      <Select onValueChange={field.onChange}>
                        <SelectTrigger className="rounded-xl mt-2 !h-12 text-gray-600 border w-full">
                          <SelectValue placeholder="Chọn thành phố" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hcm">TP.HCM</SelectItem>
                          <SelectItem value="dn">Đà Nẵng</SelectItem>
                          <SelectItem value="hn">Hà Nội</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                {/* DESCRIPTION */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <Label>Mô tả (không bắt buộc)</Label>
                      <textarea
                        {...field}
                        rows={7}
                        className="rounded-xl border mt-2 p-3 h-[100px] text-gray-700 resize-none"
                        placeholder="Mô tả tài liệu..."
                      />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button type="button" variant="outline" className="rounded-xl px-5">
                  Hủy
                </Button>
              </DialogClose>

              <Button type="submit" className="rounded-xl px-5 bg-blue-admin-primary text-white">
                Tải lên
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Form>
    </Dialog>
  )
}
