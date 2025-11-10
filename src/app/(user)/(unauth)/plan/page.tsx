'use client'

import Image from 'next/image'
import { CalendarDays, Home, Plus } from 'lucide-react'

import FriendsTrip from '@/app/(user)/(unauth)/plan/components/friendsTrip'
import TodoPlanCard from '@/app/(user)/(unauth)/plan/components/todoPlan'
import UpcomingTourList from '@/app/(user)/(unauth)/plan/components/upcomingTourList'
import { Button } from '@/components/ui/button'

export default function Page() {
  const tours = [
    {
      id: 1,
      location: 'Ha Noi',
      title: 'Bali, Indonesia',
      price: '$1,799',
      image: '/images/song_nho_que.jpg',
      duration: '5 Days',
      description:
        'Explore the stunning beaches and cultural landmarks of Bali with guided tours and local cuisine experiences.',
    },
    {
      id: 2,
      location: 'Ho Chi Minh City',
      title: 'Albuquerque, USA',
      price: '$800',
      image: '/images/duong_sat.jpg',
      duration: '3 Days',
      description:
        'Enjoy the scenic desert landscapes and historic sites of New Mexico in a short but memorable getaway.',
    },
    {
      id: 3,
      location: 'Da Nang',
      title: 'Rome, Italy',
      price: '$1,500',
      image: '/images/hanoi.jpg',
      duration: '2 days 1 night',
      description: 'Discover the timeless beauty of Rome — from the Colosseum to the Vatican, all in a compact trip.',
    },
  ]

  return (
    <div className="min-h-screen w-full bg-white flex justify-center items-start p-6">
      <div className="flex gap-10 w-full bg-[#eff7ff] p-6 rounded-4xl">
        {/* Sidebar */}
        <div className="w-[80px] bg-white rounded-3xl shadow p-4 flex flex-col items-center justify-between">
          {/* Top section */}
          <div className="flex flex-col items-center gap-8">
            {/* Navigation icons */}
            <div className="flex flex-col gap-6 mt-6">
              <button className="p-2 rounded-2xl hover:bg-blue-100 transition-all">
                <Home className="text-blue-500" size={24} />
              </button>

              <button className="p-2 rounded-2xl hover:bg-blue-100 transition-all">
                <Plus className="text-gray-600" size={24} />
              </button>

              <button className="p-2 rounded-2xl hover:bg-blue-100 transition-all">
                <CalendarDays className="text-gray-600" size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col gap-8">
          {/* Top Tour Cards */}
          <div className="flex gap-6">
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-3xl shadow hover:shadow-md transition-all w-1/3 overflow-hidden"
              >
                <div className="relative h-40">
                  <Image src={tour.image} alt={tour.title} fill className="object-cover" />
                </div>
                <div className="w-2/ w-fit max-w-[200px] bg-blue-100 text-blue-600 rounded-r-full mt-4 text-sm border-px border-blue-600 px-4 py-2">
                  {tour.location}
                </div>

                <div className="p-5 flex flex-col justify-between items-center gap-4">
                  <div className="flex justify-between items-start flex-col gap-2 w-full">
                    <h3 className="font-semibold text-sm">{tour.title}</h3>
                    <p className="text-black/60 line-clamp-2 text-sm">{tour.description}</p>
                  </div>
                  <div className="flex justify-between items-center gap-2 w-full">
                    <p className="text-gray-500 text-xs">{tour.duration}</p>
                    <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-5">Schedule</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upcoming Tour */}
          <UpcomingTourList />
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-8 w-[280px]">
          {/* To Do Plan */}
          <TodoPlanCard />
          {/* Your Next Trip */}
          <div className="bg-blue-500 text-white rounded-3xl p-6 text-left">
            <h3 className="font-semibold text-lg mb-2">Your Next Trip</h3>
            <p className="text-sm opacity-90">Rome, Italy</p>
            <div className="mt-4 flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold">3 Days</p>
                <p className="text-xs">Left</p>
              </div>
              <Button className="bg-white text-blue-500 rounded-full hover:bg-gray-100">View</Button>
            </div>
          </div>
          {/* Friends Trip */}
          <FriendsTrip />
        </div>
      </div>
    </div>
  )
}
