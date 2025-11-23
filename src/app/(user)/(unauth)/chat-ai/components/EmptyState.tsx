export default function EmptyState() {
  const suggestions = [
    { title: 'Find local foods & restaurants', icon: '🍜', desc: 'Discover the best dishes...' },
    { title: 'Explore tourist places', icon: '🗺️', desc: 'Top-rated spots to visit...' },
    { title: 'Plan a travel itinerary', icon: '📅', desc: 'Build your daily travel schedule.' },
    { title: 'Find hotels & accommodations', icon: '🏨', desc: 'Compare the best stays.' },
  ]

  return (
    <div className="flex flex-col items-center p-4 justify-center h-screen text-center space-y-4 max-h-[calc(100vh-200px)] bg-white overflow-y-auto">
      <div className="flex flex-col items-start text-left">
        <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-gray-800">Hi Traveler 👋,</h1>
        <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mt-2">
          How may I assist your journey today?
        </h1>
      </div>

      <div className="md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 max-w-4xl hidden">
        {suggestions.map((s, i) => (
          <div key={i} className="p-5 bg-white rounded-2xl border hover:shadow-md cursor-pointer">
            <span className="text-2xl">{s.icon}</span>
            <h3 className="font-semibold text-gray-800 text-[clamp(1rem,2vw,1.25rem)]">{s.title}</h3>
            <p className="text-sm text-gray-500 line-clamp-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
