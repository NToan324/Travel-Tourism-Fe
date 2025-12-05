'use client'

import { useCallback } from 'react'
import Image from 'next/image'
import { useDropzone } from 'react-dropzone'
import { CiImageOn } from 'react-icons/ci'
import { IoIosClose } from 'react-icons/io'
import { MdOutlineCloudUpload } from 'react-icons/md'

import { toastError } from '@/components/main/toastify'
import { convertByteToMB } from '@/utils/helpers'

export interface AvatarPreviewType {
  src: string
  name: string
  size: number
  file?: File
}

interface Props {
  avatarPreview: AvatarPreviewType | null
  setAvatarPreview: (val: AvatarPreviewType | null) => void
}

export default function TripCoverImageUploader({ avatarPreview, setAvatarPreview }: Props) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      if (file.size > 4 * 1024 * 1024) {
        toastError('Please select an image file less than 4 MB in size')
        return
      }
      setAvatarPreview({
        src: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
        file: file,
      })
    } else {
      toastError('Please select an image file less than 4 MB in size')
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    multiple: false,
    maxSize: 4 * 1024 * 1024,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
      'image/svg+xml': ['.svg'],
    },
  })

  return (
    <div className="space-y-3 bg-white rounded-3xl shadow p-6 col-span-2">
      <div className="text-lg font-semibold flex items-center gap-2">
        <CiImageOn className="text-blue-500" size={24} strokeWidth={0.8} /> Ảnh bìa chuyến đi
      </div>
      <p className="text-sm text-gray-500">Bạn có thể chọn tối đa 1 tệp (tối đa 2 MB)</p>

      <div
        {...getRootProps()}
        className="border border-dashed border-gray-400 rounded-lg p-6 h-40 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 transition"
      >
        <MdOutlineCloudUpload className="text-gray-500" size={36} />
        <input {...getInputProps()} />
        {isDragActive ? (
          <p className="text-gray-600">Thả tệp của bạn vào đây</p>
        ) : (
          <p className="text-sm text-gray-500">
            Kéo & thả hoặc <span className="text-blue-600 font-medium">chọn tệp</span> để tải lên
          </p>
        )}
        <p className="text-xs text-gray-400">Hỗ trợ: .jpg, .png, .svg</p>
      </div>

      {avatarPreview && (
        <div className="mt-4 flex items-center justify-between border border-gray-200 rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="relative w-[100px] h-[70px] overflow-hidden rounded-lg border">
              <Image src={avatarPreview.src} alt="trip" fill className="object-cover" />
            </div>
            <div className="flex flex-col">
              <p className="text-sm font-medium text-gray-700 line-clamp-1">{avatarPreview.name}</p>
              <p className="text-xs text-gray-500">{convertByteToMB(avatarPreview.size)} MB</p>
            </div>
          </div>
          <button
            onClick={() => setAvatarPreview(null)}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <IoIosClose size={20} className="text-gray-700" />
          </button>
        </div>
      )}
    </div>
  )
}
