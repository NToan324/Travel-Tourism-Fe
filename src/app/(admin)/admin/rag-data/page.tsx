'use client'

import { useState } from 'react'
import RagChunkModal from '@admin/admin/rag-data/components/RagChunkModal'
import RagKnowledgeTable from '@admin/admin/rag-data/components/RagKnowledgeTable'

export default function Page() {
  const [openModal, setOpenModal] = useState(false)
  const [selectedKnowledge, setSelectedKnowledge] = useState<any>(null)

  return (
    <div className="space-y-8">
      <p className="text-2xl font-semibold text-gray-700">Knowledge Store</p>

      <RagKnowledgeTable
        onSelect={(item) => {
          setSelectedKnowledge(item)
          setOpenModal(true)
        }}
      />

      {selectedKnowledge && (
        <RagChunkModal open={openModal} onOpenChange={setOpenModal} knowledge={selectedKnowledge} />
      )}
    </div>
  )
}
