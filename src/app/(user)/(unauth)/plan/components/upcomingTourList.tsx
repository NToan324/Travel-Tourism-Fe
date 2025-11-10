'use client'

import { useState } from 'react'
import Image from 'next/image'
import { TbEditCircle } from 'react-icons/tb'

import UpcomingTourDetail from '@/app/(user)/(unauth)/plan/components/upcomingTourDetail'
import { Button } from '@/components/ui/button'

export default function UpcomingTourList() {
  const [selectedTour, setSelectedTour] = useState(0)

  const upcomingTours = [
    {
      id: 1,
      title: 'Machu Picchu Adventure',
      date: 'Wed, Nov 12 - Sat, Nov 15',
      location: 'Peru',
      image: '/images/beach.jpg',
      about:
        'This tour is perfect not only for those who are planning a romantic trip, but also for those who want to have fun and interesting time with friends.',
      stats: { mountains: 21, parks: 11, galleries: 19 },
      duration: '4 days',
      dateRange: 'Nov 12 - Nov 15',
      recommended: [
        { name: 'Choco Bi-Chorama Cafe', image: '/images/beach.jpg', type: 'Cafe' },
        { name: 'E. Molina', image: '/images/beach.jpg', type: 'Shop' },
      ],
    },
    {
      id: 2,
      title: 'Great Canyon Trek',
      date: 'Tue, Dec 2 - Fri, Dec 5',
      location: 'USA',
      image: '/images/festival.jpg',
      about: 'Enjoy breathtaking landscapes and hiking experiences through the Great Canyon trail with expert guides.',
      stats: { mountains: 12, parks: 5, galleries: 6 },
      duration: '3 days',
      dateRange: 'Dec 2 - Dec 5',
      recommended: [
        { name: 'Sunset Point View', image: '/images/festival.jpg', type: 'Spot' },
        { name: 'Trail House', image: '/images/festival.jpg', type: 'Cafe' },
      ],
    },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-3xl shadow p-6">
      {/* Left: Tour list */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Upcoming Tour</h2>
        <div className="space-y-5">
          {upcomingTours.map((tour, index) => (
            <div
              key={tour.id}
              className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition ${
                selectedTour === index ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-[70px] h-[50px] relative overflow-hidden">
                  <Image src={tour.image} alt={tour.title} fill className="rounded-xl object-cover" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">{tour.title}</h4>
                  <p className="text-gray-500 text-sm">{tour.date}</p>
                  <p className="text-gray-400 text-sm">{tour.location}</p>
                </div>
              </div>
              <div className="flex justify-between items-center gap-2">
                <Button
                  className="rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                  onClick={() => setSelectedTour(index)}
                >
                  Details
                </Button>
                <Button className="rounded-full bg-red-100 text-red-600 hover:bg-red-200">
                  <TbEditCircle />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Detail panel */}
      <UpcomingTourDetail tour={upcomingTours[selectedTour]} />
    </div>
  )
}
