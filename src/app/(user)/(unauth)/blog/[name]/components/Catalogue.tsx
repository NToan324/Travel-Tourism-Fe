import React from 'react'

export interface Session {
  title: string
  content: string
  images: string[]
  _id: string
}

interface CatalogueProps {
  data: Session[]
}

export default function Catalogue({ data }: CatalogueProps) {
  return (
    <div className="rounded-2xl p-6 flex flex-col justify-start gap-6 items-start bg-blue-50 w-full">
      <h3 className="text-lg text-start font-bold uppercase border-l-4 border-blue-700 pl-3">Catalogue</h3>
      <div className="grid grid-cols-2 gap-4">
        {data.map((item, index) => (
          <div className="flex gap-2" key={item._id}>
            <p className="font-[550] text-base text-blue-700 w-6">{index + 1}</p>
            <p className="text-base text-blue-950">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
