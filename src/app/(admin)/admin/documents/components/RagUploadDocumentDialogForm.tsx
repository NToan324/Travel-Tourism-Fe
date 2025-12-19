'use client'

import { useCallback, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { useForm } from 'react-hook-form'
import { FaFileAlt, FaFilePdf, FaFileWord } from 'react-icons/fa'
import { IoIosClose } from 'react-icons/io'
import { LuCheck } from 'react-icons/lu'
import { MdOutlineCloudUpload } from 'react-icons/md'
import { RiFileExcel2Line } from 'react-icons/ri'
import z from 'zod'

import Loading from '@/components/main/loading'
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
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TOPIC } from '@/constant'
import { useCreateKnowledgeDocument } from '@/hooks/useKnowledge'
import { useUploadFile } from '@/hooks/useUpload'
import { convertByteToMB } from '@/utils/helpers'

interface DialogUploadDocumentProps {
  open: boolean
  setOpen: (open: boolean) => void
}

const ragDocumentSchema = z
  .object({
    filename: z.string().optional(),
    topic: z.string().optional(),
    region: z.string().optional(),
    description: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const filename = data.filename ?? ''
    const isExcel = filename.endsWith('.xlsx') || filename.endsWith('.xls') || filename.endsWith('.csv')

    if (!isExcel) {
      if (!data.topic) {
        ctx.addIssue({
          path: ['topic'],
          message: 'Vui lòng chọn chủ đề cho tài liệu',
          code: z.ZodIssueCode.custom,
        })
      }

      if (!data.region) {
        ctx.addIssue({
          path: ['region'],
          message: 'Vui lòng chọn khu vực cho tài liệu',
          code: z.ZodIssueCode.custom,
        })
      }
    }
  })

export function DialogUploadDocument({ open, setOpen }: DialogUploadDocumentProps) {
  const form = useForm<z.infer<typeof ragDocumentSchema>>({
    resolver: zodResolver(ragDocumentSchema),
    defaultValues: {
      filename: '',
      topic: '',
      region: '',
      description: '',
    },
  })

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [progress, setProgress] = useState<number>(0)
  const { mutateAsync: uploadDocument, isPending: isPendingUploadDocument } = useUploadFile()
  const { mutate: createKnowledgeDocument, isPending: isPendingCreateKnowledgeDocument } = useCreateKnowledgeDocument()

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

    if (file.name.endsWith('.xls') || file.name.endsWith('.xlsx') || file.name.endsWith('.csv'))
      return (
        <div className="px-1 py-2 border-[0.5px] border-green-400 rounded-[8px] flex justify-center items-center bg-green-50">
          <RiFileExcel2Line size={36} className="text-green-500" />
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
    maxSize: 5 * 1024 * 1024,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt', '.csv', 'xls', '.xlsx'],
      'application/msword': ['.doc'],
      'application/vnd.ms-excel': ['.xls', '.csv'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
  })

  const handleSubmit = async (data: z.infer<typeof ragDocumentSchema>) => {
    if (!selectedFile) {
      toastError('Chưa có file nào được chọn')
      return
    }

    const responseUpload = await uploadDocument(selectedFile)
    if (!responseUpload?.data) {
      toastError('Tải tệp thất bại. Vui lòng thử lại.')
      return
    }
    const { url, public_id, file_name, mime_type, size } = responseUpload.data

    const payload = {
      url,
      public_id,
      file_name,
      name: data.filename || selectedFile.name,
      mime_type,
      size,
      topic: data.topic || null,
      location: data.region || null,
      source: data.description || null,
    }

    createKnowledgeDocument(payload)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus size={18} className="mr-2" />
          Thêm tài liệu
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[825px] max-h-[90vh] overflow-y-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <DialogHeader>
              <DialogTitle>Tải tệp lên</DialogTitle>
              <Label className="text-black/50 font-normal leading-5">
                Lưu ý: Hệ thống chỉ tiếp nhận tệp EXCEL, CSV, PDF, DOC/DOCX, TXT. Các định dạng khác sẽ bị từ chối.
              </Label>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-6 mt-4">
              <div>
                <div
                  {...getRootProps()}
                  className="border-2 border-dashed flex h-40 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl mt-2 border-gray-300"
                >
                  <MdOutlineCloudUpload className="text-gray-500" size={36} />
                  <input {...getInputProps()} />

                  {isDragActive ? (
                    <p className="text-sm font-medium text-blue-600">Thả tệp vào đây để bắt đầu tải lên</p>
                  ) : (
                    <p className="text-sm text-gray-700 text-center">
                      Kéo & thả tệp vào khu vực này hoặc <br />
                      <span className="text-blue-600 font-medium">nhấn để chọn tệp từ máy tính</span>
                    </p>
                  )}

                  <p className="text-xs text-gray-400 text-center">Dung lượng tối đa 5MB</p>
                </div>

                {selectedFile && (
                  <div className="flex items-center gap-3 mt-4 p-3 border rounded-lg">
                    {getFileIcon(selectedFile)}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{selectedFile.name}</p>
                      <p className="text-xs text-gray-500">{convertByteToMB(selectedFile.size)} MB</p>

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

              <div className="flex flex-col gap-4">
                {/* topic */}
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <Label>Phân loại</Label>
                      <Select
                        onValueChange={field.onChange}
                        disabled={
                          selectedFile?.name.endsWith('xlsx') ||
                          selectedFile?.name.endsWith('csv') ||
                          selectedFile?.name.endsWith('xls') ||
                          selectedFile === null
                        }
                      >
                        <SelectTrigger className="rounded-xl mt-2 text-gray-600 border w-full !h-12">
                          <SelectValue placeholder="Chọn chủ đề" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(TOPIC).map((topic) => (
                            <SelectItem key={topic} value={topic}>
                              {topic}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage {...field} />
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
                      <Select
                        onValueChange={field.onChange}
                        disabled={
                          selectedFile?.name.endsWith('xlsx') ||
                          selectedFile?.name.endsWith('csv') ||
                          selectedFile?.name.endsWith('xls') ||
                          selectedFile === null
                        }
                      >
                        <SelectTrigger className="rounded-xl mt-2 !h-12 text-gray-600 border w-full">
                          <SelectValue placeholder="Chọn thành phố" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Thành phố Hồ Chí Minh">Thành phố Hồ Chí Minh</SelectItem>
                          <SelectItem value="Đà Nẵng">Đà Nẵng</SelectItem>
                          <SelectItem value="Hà Nội">Hà Nội</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage {...field} />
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
                      <FormMessage {...field} />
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

              <Button
                disabled={
                  isPendingUploadDocument || isPendingCreateKnowledgeDocument || !selectedFile || progress < 100
                }
                type="submit"
                className="rounded-xl px-5 bg-blue-admin-primary text-white"
              >
                Tải lên
                {(isPendingUploadDocument || isPendingCreateKnowledgeDocument) && <Loading />}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
