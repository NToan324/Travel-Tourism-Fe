'use client'

import { useState } from 'react'

import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { convertStringToDate } from '@/utils/helpers'

interface RagUploadedDocumentsProps {
  title: string
  documents: {
    id: string
    filename: string
    uploadedBy: string
    uploaderAvatar?: string
    size: string
    status: 'indexed' | 'pending' | 'failed' | string
    date: string
  }[]
}

export default function RagUploadedDocumentsTable({ documents, title }: RagUploadedDocumentsProps) {
  const [search, setSearch] = useState('')

  const filteredDocs = documents.filter((doc) => doc.filename.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="">
      {/* HEADER */}
      <div className="flex justify-between items-center pb-4">
        <div className="flex justify-start items-center pl-4">
          <p className="text-lg font-semibold text-gray-700">{title}</p>
        </div>

        <div className="flex items-center gap-3">
          {/* SEARCH */}
          <Input
            placeholder="Tìm kiếm tên tài liệu"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl h-12 w-[250px]"
          />
        </div>
      </div>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Số thứ tự</TableHead>
            <TableHead>Tên file</TableHead>
            <TableHead>Tải lên bởi</TableHead>
            <TableHead>Kích thước</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Ngày</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredDocs.map((doc) => (
            <TableRow key={doc.id}>
              <TableCell>#{doc.id}</TableCell>
              {/* File */}
              <TableCell>{doc.filename}</TableCell>

              {/* Uploaded by */}
              <TableCell>{doc.uploadedBy}</TableCell>

              {/* file size */}
              <TableCell>{doc.size}</TableCell>

              {/* status */}
              <TableCell>
                {doc.status === 'indexed' && (
                  <span className="px-5 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium">Active</span>
                )}

                {doc.status === 'pending' && (
                  <span className="px-5 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                    Pending
                  </span>
                )}

                {doc.status === 'failed' && (
                  <span className="px-5 py-2 rounded-full bg-red-100 text-red-700 text-sm font-medium">Failed</span>
                )}
              </TableCell>

              {/* date */}
              <TableCell className="text-gray-600">{convertStringToDate(doc.date)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
