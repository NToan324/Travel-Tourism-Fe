import React from 'react'

export const FeatureCard = ({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: React.ReactNode
}) => {
  return (
    <div className="flex flex-col items-start gap-4 bg-blue-50 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 text-white flex-shrink-0">
        {icon}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1 leading-relaxed line-clamp-2">{description}</p>
      </div>
    </div>
  )
}
