import Image from 'next/image'
import { MapPin } from 'lucide-react'

export default function FriendsTrip() {
  const friends = [
    {
      name: 'Mai Fernandes',
      img: 'https://avatar.iran.liara.run/public/1',
      location: 'Los Palmos, Spain',
    },
    {
      name: 'Lara Olsen',
      img: 'https://avatar.iran.liara.run/public/2',
      location: 'Tokyo, Japan',
    },
    {
      name: 'Eric Garcia',
      img: 'https://avatar.iran.liara.run/public/3',
      location: 'Paris, France',
    },
  ]

  return (
    <div className="bg-white rounded-3xl shadow p-6 w-full h-fit">
      <h3 className="font-semibold mb-4 text-gray-800">Bạn cùng chuyến đi</h3>

      <div className="space-y-4">
        {friends.map((f, i) => (
          <div key={i} className="flex items-center gap-3">
            <Image src={f.img} alt={f.name} width={40} height={40} className="rounded-full object-cover" />
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-800">{f.name}</p>
              <div className="flex items-center gap-1 text-gray-500 text-xs">
                <MapPin size={14} className="text-blue-500" />
                <span>{f.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
