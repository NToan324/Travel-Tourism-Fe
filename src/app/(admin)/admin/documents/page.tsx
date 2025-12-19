'use client'

import HeaderTitleAdmin from '@admin/admin/(components)/Header'
import RagUploadedDocumentsTable from '@admin/admin/documents/components/RagUploadedDocuments'

import PaginationCustom from '@/components/main/paginationCustom'
import { useGetKnowledgeBase } from '@/hooks/useKnowledge'

export default function Page() {
  const { data: knowledgeBase, isPending: isKnowledgeBasePending } = useGetKnowledgeBase()

  return (
    <div className="space-y-6">
      <HeaderTitleAdmin title="Quản lý tài liệu" subTitle="5 tài liệu" />
      <div className="bg-white rounded-2xl shadow border p-4">
        <RagUploadedDocumentsTable
          title="Danh sách tài liệu đã upload"
          documents={knowledgeBase?.data.docs || []}
          isPending={isKnowledgeBasePending}
        />
      </div>
      <PaginationCustom
        totalPages={knowledgeBase?.data.pagination.totalPages || 1}
        currentPage={1}
        onPageChange={(page) => console.log('Go to page:', page)}
        className="mb-4"
        hidden={knowledgeBase?.data.pagination.totalPages ? knowledgeBase?.data.pagination.totalPages <= 1 : false}
      />
    </div>
  )
}
