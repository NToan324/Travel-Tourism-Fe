'use client'

import { FaHotel } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { FiSearch } from 'react-icons/fi'
import { MdFastfood } from 'react-icons/md'

import { Button } from '@/components/ui/button'

export const SearchBar = () => {
  return (
    <div className="bg-white border shadow-2xl md:mb-0 mb-20 shadow-blue-200 flex justify-between items-center gap-4 p-3 rounded-full w-full h-20 max-w-[80%]">
      <div className="md:flex hidden justify-baseline items-center gap-4">
        <div className="rounded-full bg-blue-100 w-14 h-14 flex justify-center items-center">
          <FaLocationDot className="text-blue-600" size={18} />
        </div>
        <div className="flex text-black flex-col justify-center items-start gap-1">
          <p className="font-[550] text-lg">Địa điểm</p>
          <input type="text" placeholder="Nhập điểm đến của bạn" className="bg-none text-sm border-none outline-none" />
        </div>
      </div>

      <div className="md:flex hidden justify-baseline items-center gap-4">
        <div className="rounded-full bg-orange-100 w-14 h-14 flex justify-center items-center">
          <MdFastfood className="text-orange-600" size={18} />
        </div>
        <div className="flex text-black flex-col justify-center items-start gap-1">
          <p className="font-[550] text-lg">Thức ăn</p>
          <input
            type="text"
            placeholder="Nhập món ăn yêu thích của bạn"
            className="bg-none text-sm border-none outline-none"
          />
        </div>
      </div>

      <div className="md:flex hidden  justify-baseline items-center gap-4">
        <div className="rounded-full bg-green-100 w-14 h-14 flex justify-center items-center">
          <FaHotel className="text-green-600" size={18} />
        </div>
        <div className="flex text-black flex-col justify-center items-start gap-1">
          <p className="font-[550] text-lg">Khách sạn</p>
          <input
            type="text"
            placeholder="Nhập khách sạn của bạn"
            className="bg-none text-sm border-none outline-none"
          />
        </div>
      </div>

      <Button className="rounded-full bg-blue-300 md:bg-blue-600 hover:bg-blue-700 md:w-1/4 w-full h-full flex justify-between px-2 items-center gap-2">
        <span className="ml-4">Tìm cuộc phiêu lưu của tôi</span>
        <div className="bg-white rounded-full w-10 h-10 flex justify-center items-center">
          <FiSearch className="text-black" size={20} />
        </div>
      </Button>
    </div>
  )
}
