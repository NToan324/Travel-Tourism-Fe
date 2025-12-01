'ues client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDropzone } from 'react-dropzone'
import { useForm } from 'react-hook-form'
import { IoIosCamera, IoIosClose } from 'react-icons/io'
import { MdOutlineCloudUpload } from 'react-icons/md'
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
import { Form, FormField, FormItem } from '@/components/ui/form'
import { useUploadImage } from '@/hooks/useUpload'
import { useUpdateProfile } from '@/hooks/useUser'
import { avatarPreviewType } from '@/types/common.type'
import { convertByteToMB } from '@/utils/helpers'

interface DialogUpdateAvatarProfileProps {
  open: boolean
  setOpen: (open: boolean) => void
  data: string
}

const changeAvatar = z.object({
  avatar: z.string().nonempty('Please upload an avatar image'),
})

export function DialogUpdateAvatarProfile({ open, setOpen, data }: DialogUpdateAvatarProfileProps) {
  const form = useForm<z.infer<typeof changeAvatar>>({
    resolver: zodResolver(changeAvatar),
    defaultValues: {
      avatar: '',
    },
  })

  const [avatarPreview, setAvatarPreview] = useState<avatarPreviewType | null>(null)

  const { mutate: updateProfile, isPending: isPendingUpdateProfile } = useUpdateProfile({
    onClose: () => {
      setOpen(false)
      form.reset()
      setAvatarPreview(null)
    },
  })
  const { mutateAsync: uploadCategoryImage, isPending: isPendingUploadImage } = useUploadImage()

  useEffect(() => {
    if (data) {
      form.setValue('avatar', data)
    }
  }, [data, form])

  const onDrop = useCallback(
    (acceptFile: File[]) => {
      if (acceptFile && acceptFile.length > 0) {
        setAvatarPreview({
          src: URL.createObjectURL(acceptFile[0]),
          name: acceptFile[0].name,
          size: acceptFile[0].size,
          file: acceptFile[0],
        })
        form.setValue('avatar', acceptFile[0].name)
      } else {
        toastError('Vui lòng chọn một tệp hình ảnh có kích thước nhỏ hơn 2 MB')
      }
    },
    [form]
  )

  const removeFile = () => {
    setAvatarPreview(null)
    form.setValue('avatar', '')
  }
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    multiple: false,
    maxSize: 2 * 1024 * 1024,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
      'image/svg+xml': ['.svg'],
    },
  })

  const handleSubmit = async () => {
    if (!avatarPreview?.file) {
      toastError('Vui lòng tải lên một hình ảnh từ thiết bị của bạn')
      return
    }
    const { data: imageUrl } = await uploadCategoryImage(avatarPreview.file)
    if (imageUrl) {
      updateProfile({ avatar: imageUrl.url })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogTrigger asChild>
            <Button type="button" variant={'outline'}>
              <IoIosCamera className="md:size-5 size-3 group-hover:scale-110 transition-transform duration-200" />
              Thay đổi ảnh đại diện
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[725px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Chọn ảnh đại diện</DialogTitle>
            </DialogHeader>
            <div className="flex justify-between items-center gap-8 w-full flex-col p-2">
              <div className="flex flex-col w-full justify-start items-start gap-4">
                <div className="flex flex-col w-full gap-2">
                  <p className="text-sm font-medium text-[#6D6D6D]">Bạn có thể chọn tối đa 1 tệp</p>
                </div>
                <FormField
                  control={form.control}
                  name="avatar"
                  render={() => (
                    <FormItem className="w-full space-y-2">
                      <div
                        {...getRootProps()}
                        className="border-shade-1 flex h-36 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[8px] border border-dashed p-2"
                      >
                        <MdOutlineCloudUpload className="text-shade-1" size={36} />
                        <input {...getInputProps()} />
                        {isDragActive ? (
                          <p className="text-center">Kéo và thả tệp của bạn vào đây</p>
                        ) : (
                          <p className="text-center text-sm">
                            Kéo và thả tệp của bạn vào đây hoặc nhấp{' '}
                            <span className="text-blue-tertiary">Chọn tệp để tải lên</span>{' '}
                          </p>
                        )}
                        <p className="text-sm text-[#A1A1A1]">Kích thước tệp tối đa là 2 MB.</p>
                      </div>
                    </FormItem>
                  )}
                />

                <p className="text-sm font-medium text-[#6D6D6D]">Định dạng được hỗ trợ: .jpg, .png, .svg.</p>
                {form.formState.errors.avatar && (
                  <p className="text-red-500 text-sm mt-2">{form.formState.errors.avatar.message}</p>
                )}
                {avatarPreview && (
                  <>
                    <div className="h-px w-full bg-gray-300"></div>
                    <div className="flex w-full items-center justify-between gap-3 rounded-[12px] border border-[#E7E7E7] p-4">
                      <div className="flex items-center justify-start gap-2">
                        <div className="relative overflow-hidden w-[120px] max-w-[120px] h-[120px] border-2 border-black/10 rounded-[20px]">
                          <Image
                            src={avatarPreview.src || '/images/laptop.png'}
                            alt="product image"
                            fill
                            objectFit="cover"
                          />
                        </div>
                        <div className="flex flex-col items-start justify-between">
                          <h5 className="line-clamp-2 text-sm font-semibold text-[#6D6D6D]">
                            {form.getValues('avatar') || avatarPreview.name || 'default.jpg'}
                          </h5>
                          <p className="text-xs text-[#A1A1A1]">
                            {avatarPreview.size ? convertByteToMB(avatarPreview.size) || 0 : 0} mb
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E4E4E4]"
                        onClick={removeFile}
                      >
                        <IoIosClose size={20} />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <DialogFooter className="flex flex-row justify-end items-center">
              <DialogClose asChild>
                <Button
                  variant="outline"
                  type="button"
                  className="rounded-2xl max-w-[100px]"
                  onClick={() => form.reset()}
                >
                  Hủy
                </Button>
              </DialogClose>
              <Button
                disabled={isPendingUpdateProfile || isPendingUploadImage}
                type="submit"
                className="w-full float-end max-w-[200px] bg-blue-600 hover:bg-blue-700 text-white rounded-2xl"
                onClick={form.handleSubmit(handleSubmit)}
              >
                Cập nhật ảnh đại diện
                {isPendingUpdateProfile || (isPendingUploadImage && <Loading />)}
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Form>
    </Dialog>
  )
}
