'use client'

import { useState } from 'react'
import { ConfirmDeleteModal } from '@admin/admin/documents/components/ConfirmDeleteModal'
import { ViewDocumentModal } from '@admin/admin/documents/components/ViewDocumentModal'
import { Download, Eye, Trash } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { convertStringToDate } from '@/utils/helpers'

interface RagUploadedDocumentsProps {
  title: string
  documents: {
    id: string
    filename: string
    fileType: string
    uploadedBy: string
    uploaderAvatar?: string
    size: string
    status: 'indexed' | 'pending' | 'failed' | string
    date: string
  }[]
}

export default function RagUploadedDocumentsTable({ documents, title }: RagUploadedDocumentsProps) {
  const [search, setSearch] = useState('')
  const [openView, setOpenView] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)

  const [selectedDoc, setSelectedDoc] = useState<any>(null)

  const filteredDocs = documents.filter((doc) => doc.filename.toLowerCase().includes(search.toLowerCase()))

  function downloadDocument(url: string, filename: string) {
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
  }
  return (
    <div className="">
      {/* HEADER */}
      <div className="flex justify-between items-center pb-4">
        <div className="flex justify-start items-center pl-4">
          <p className="text-lg font-semibold text-gray-700">{title}</p>
        </div>

        <Input
          placeholder="Tìm kiếm tên tài liệu"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl h-12 w-[250px]"
        />
      </div>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Số thứ tự</TableHead>
            <TableHead>Tên file</TableHead>
            <TableHead>Người upload</TableHead>
            <TableHead>Kích thước</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Ngày</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredDocs.map((doc) => (
            <TableRow key={doc.id}>
              {/* ID */}
              <TableCell>#{doc.id}</TableCell>

              {/* File name + Type */}
              <TableCell>
                <div className="flex gap-2 items-center">
                  <p>{doc.filename}</p>
                  <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600">{doc.fileType}</span>
                </div>
              </TableCell>

              {/* Uploaded by */}
              <TableCell>
                <div className="flex items-center gap-3">
                  <span>{doc.uploadedBy}</span>
                </div>
              </TableCell>

              {/* Size */}
              <TableCell>{doc.size}</TableCell>

              {/* Status */}
              <TableCell>
                {doc.status === 'indexed' && (
                  <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium">Active</span>
                )}
                {doc.status === 'pending' && (
                  <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                    Pending
                  </span>
                )}
                {doc.status === 'failed' && (
                  <span className="px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-medium">Failed</span>
                )}
              </TableCell>

              {/* Date */}
              <TableCell className="text-gray-600">{convertStringToDate(doc.date)}</TableCell>

              {/* Action buttons */}
              <TableCell className="text-center">
                <div className="flex gap-2 justify-center">
                  <button
                    className="flex items-center justify-center w-9 h-9 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition"
                    onClick={() => {
                      setSelectedDoc(doc)
                      setOpenView(true)
                    }}
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    className="flex items-center justify-center w-9 h-9 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl transition"
                    onClick={() => downloadDocument(doc.filename, doc.filename)}
                  >
                    <Download size={18} />
                  </button>

                  <button
                    className="flex items-center justify-center w-9 h-9 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition"
                    onClick={() => {
                      setSelectedDoc(doc)
                      setOpenDelete(true)
                    }}
                  >
                    <Trash size={18} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {selectedDoc && (
        <ViewDocumentModal
          open={openView}
          onOpenChange={setOpenView}
          filename={selectedDoc.filename}
          url={selectedDoc.url}
        />
      )}

      {selectedDoc && (
        <ConfirmDeleteModal
          open={openDelete}
          onOpenChange={setOpenDelete}
          filename={selectedDoc.filename}
          onConfirm={() => {
            console.log('XÓA FILE: ', selectedDoc.id)
            setOpenDelete(false)
          }}
        />
      )}
    </div>
  )
}
