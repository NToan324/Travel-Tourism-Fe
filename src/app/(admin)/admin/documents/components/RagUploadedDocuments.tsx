'use client'

import { useState } from 'react'
import { ConfirmDeleteModal } from '@admin/admin/documents/components/ConfirmDeleteModal'
import { DialogUploadDocument } from '@admin/admin/documents/components/RagUploadDocumentDialogForm'
import { Download, RefreshCcw, Trash } from 'lucide-react'

import Loading from '@/components/main/loading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DOCUMENT_STATUS } from '@/constant'
import { useDesyncKnowledgeDocument, useSyncKnowledgeDocument } from '@/hooks/useKnowledge'
import { KnowledgeDocumentResponse } from '@/types/knowledge.type'
import { convertByteToMB, convertStringToDate } from '@/utils/helpers'

interface RagUploadedDocumentsProps {
  title: string
  documents: KnowledgeDocumentResponse[]
  isPending: boolean
}

export default function RagUploadedDocumentsTable({ documents, isPending }: RagUploadedDocumentsProps) {
  const [search, setSearch] = useState('')
  const [documentId, setDocumentId] = useState<string | null>(null)
  const [desyncDocument, setDesyncDocument] = useState<KnowledgeDocumentResponse | null>(null)
  const [openUploadDialog, setOpenUploadDialog] = useState(false)
  const filteredDocs = documents?.filter((doc) => doc.file_name.toLowerCase().includes(search.toLowerCase()))

  const { mutate, isPending: isSyncing } = useSyncKnowledgeDocument()
  const { mutate: desyncMutate, isPending: isDesyncing } = useDesyncKnowledgeDocument()

  function downloadDocument(url: string, name: string) {
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.click()
  }

  const handleSyncDocument = (id: string) => {
    setDocumentId(id)
    mutate(id)
  }

  const handleDesyncDocument = (id: string) => {
    desyncMutate(id, {
      onSuccess: () => {
        setDesyncDocument(null)
      },
    })
  }

  return (
    <div className="">
      <div className="flex justify-between items-center pb-4">
        <Input
          placeholder="Tìm kiếm tên tài liệu"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl h-12 w-[250px]"
        />
        <DialogUploadDocument open={openUploadDialog} setOpen={setOpenUploadDialog} />
      </div>
      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Số thứ tự</TableHead>
            <TableHead>Tên file</TableHead>
            <TableHead>Kích thước</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Ngày</TableHead>
            <TableHead className="text-center">Thao tác</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isPending || !documents ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-10">
                <div className="w-full flex justify-center">
                  <Loading className="text-blue-500" />
                </div>
              </TableCell>
            </TableRow>
          ) : filteredDocs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-10">
                Không tìm thấy tài liệu.
              </TableCell>
            </TableRow>
          ) : (
            filteredDocs.map((doc, index) => (
              <TableRow key={doc._id}>
                {/* ID */}
                <TableCell>{index + 1}</TableCell>

                {/* File name + Type */}
                <TableCell>
                  <div className="flex gap-2 items-center">
                    <p>{doc.file_name}</p>
                    <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600">
                      {doc.type.split('')[0].toUpperCase() + doc.type.slice(1)}
                    </span>
                  </div>
                </TableCell>

                {/* Size */}
                <TableCell>{convertByteToMB(doc.size)} MB</TableCell>

                {/* Status */}
                {documentId === doc._id && isSyncing ? (
                  <TableCell>
                    <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                      Đang đồng bộ
                    </span>
                  </TableCell>
                ) : (
                  <TableCell>
                    {doc.status === DOCUMENT_STATUS.UPLOADED && (
                      <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                        Đã tải lên
                      </span>
                    )}
                    {doc.status === DOCUMENT_STATUS.SYNCING && (
                      <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                        Đang đồng bộ
                      </span>
                    )}
                    {doc.status === DOCUMENT_STATUS.SYNCED && (
                      <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                        Đã đồng bộ
                      </span>
                    )}
                    {doc.status === DOCUMENT_STATUS.ERROR && (
                      <span className="px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-medium">
                        Lỗi tải lên
                      </span>
                    )}
                  </TableCell>
                )}

                {/* Date */}
                <TableCell className="text-gray-600">{convertStringToDate(doc.updatedAt)}</TableCell>

                {/* Action buttons */}
                <TableCell className="text-center">
                  <div className="flex gap-2 justify-center">
                    <Button
                      disabled={(isSyncing && documentId === doc._id) || doc.status === DOCUMENT_STATUS.SYNCED}
                      className="flex items-center justify-center w-9 h-9 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition"
                      onClick={() => handleSyncDocument(doc._id)}
                    >
                      {isSyncing && documentId === doc._id ? (
                        <Loading className="text-blue-600 size-4" />
                      ) : (
                        <RefreshCcw size={16} />
                      )}
                    </Button>
                    <Button
                      className="flex items-center justify-center w-9 h-9 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition"
                      onClick={() => setDesyncDocument(doc)}
                    >
                      <Trash size={18} />
                    </Button>
                    <Button
                      className="flex items-center justify-center w-9 h-9 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl transition"
                      onClick={() => downloadDocument(doc.url, doc.file_name)}
                    >
                      <Download size={18} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {desyncDocument && (
        <ConfirmDeleteModal
          open={Boolean(desyncDocument)}
          onOpenChange={() => setDesyncDocument(null)}
          onConfirm={() => handleDesyncDocument(desyncDocument._id)}
          title="Loại bỏ tài liệu"
          content="Tài liệu này sẽ bị loại khỏi hệ thống tri thức và không còn được sử dụng cho quá trình truy vấn AI. Tệp gốc vẫn được giữ nguyên. Bạn có chắc chắn muốn tiếp tục?"
          isPending={isDesyncing}
        />
      )}
    </div>
  )
}
