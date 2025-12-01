'use client'

import { useState } from 'react'
import { DialogUploadDocument } from '@admin/admin/documents/components/RagUploadDocumentDialogForm.tsx'
import RagUploadedDocumentsTable from '@admin/admin/documents/components/RagUploadedDocuments'

import PaginationCustom from '@/components/main/paginationCustom'

export default function Page() {
  const [openUploadDialog, setOpenUploadDialog] = useState(false)

  const documents = [
    {
      id: '001',
      filename: 'hanoi-food.pdf',
      fileType: 'PDF',
      uploadedBy: 'Admin',
      uploaderAvatar: '/avatars/admin.png',
      size: '1.2 MB',
      status: 'indexed',
      date: '2025-01-21',
    },
    {
      id: '002',
      filename: 'danang-tour-guide.pdf',
      fileType: 'PDF',
      uploadedBy: 'Admin',
      uploaderAvatar: '/avatars/admin.png',
      size: '856 KB',
      status: 'pending',
      date: '2025-01-20',
    },
  ]

  return (
    <div className="space-y-6">
      {/* HEADER ACTION BAR */}
      <div className="flex justify-between items-center">
        <p className="text-2xl font-semibold">Document</p>

        <DialogUploadDocument open={openUploadDialog} setOpen={setOpenUploadDialog} />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow border p-4">
        <RagUploadedDocumentsTable title="Danh sách tài liệu đã upload" documents={documents} />
      </div>
      <PaginationCustom
        totalPages={5}
        currentPage={1}
        onPageChange={(page) => console.log('Go to page:', page)}
        className="mb-4"
      />
    </div>
  )
}
