'use client'

import { useState } from 'react'
import HeaderTitleAdmin from '@admin/admin/(components)/Header'
import RagBarTrend from '@admin/admin/dashboard/components/RagBarTrend'
import RagCircleProgress from '@admin/admin/dashboard/components/RagCircleProgress'
import RagDistributionSection from '@admin/admin/dashboard/components/RagDistributionSection'
import RagUploadedDocumentsTable from '@admin/admin/dashboard/components/RagUploadedDocuments'
import RagYearlyTrend from '@admin/admin/dashboard/components/RagYearlyTrend'

import PaginationCustom from '@/components/main/paginationCustom'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function Page() {
  const [timeFilter, setTimeFilter] = useState('today')
  const [yearFilter, setYearFilter] = useState('2025')
  return (
    <div className="w-full space-y-10">
      <HeaderTitleAdmin title="Bảng điều khiển quản trị" subTitle="Tổng quan về hoạt động và số liệu" />
      <RagDistributionSection
        metrics={[
          {
            value: 1284,
            label: 'Tổng tài liệu',
          },
          {
            value: 52,
            label: 'Hà Nội',
            percent: 52,
          },
          {
            value: 23,
            label: 'Đà Nẵng',
            percent: 23,
          },
          {
            value: 25,
            label: 'TP.HCM',
            percent: 25,
          },
          {
            value: 14,
            label: 'Huế',
            percent: 14,
          },
        ]}
      />
      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-3 flex justify-end items-center gap-4">
          {/* TIME FILTER */}
          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-[160px] !h-12 rounded-xl">
              <SelectValue placeholder="Hôm nay" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hôm nay</SelectItem>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
            </SelectContent>
          </Select>

          {/* YEAR FILTER */}
          <Select value={yearFilter} onValueChange={setYearFilter}>
            <SelectTrigger className="w-[110px] !h-12 rounded-xl">
              <SelectValue placeholder="2025" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <RagCircleProgress title="Trạng thái xử lý tài liệu" indexed={965} pending={319} />
        <RagBarTrend
          title="Tài liệu đã xử lý trong tuần"
          data={[
            { label: 'Mon', value: 32 },
            { label: 'Tue', value: 51 },
            { label: 'Wed', value: 29 },
            { label: 'Thu', value: 78 },
            { label: 'Fri', value: 41 },
            { label: 'Sat', value: 34 },
            { label: 'Sun', value: 21 },
          ]}
        />
        <RagYearlyTrend
          title="Biểu đồ xu hướng hàng năm"
          data={[
            { label: 'Jan', value2023: 72, value2022: 65 },
            { label: 'Feb', value2023: 75, value2022: 63 },
            { label: 'Mar', value2023: 80, value2022: 68 },
            { label: 'Apr', value2023: 78, value2022: 64 },
            { label: 'May', value2023: 85, value2022: 70 },
            { label: 'Jun', value2023: 82, value2022: 68 },
          ]}
        />
      </div>
      <div className="space-y-10  shadow-2xl bg-white rounded-3xl p-6">
        <RagUploadedDocumentsTable
          title="Tài liệu đã tải lên"
          documents={[
            {
              id: '1',
              filename: 'ha-noi-guide.pdf',
              uploadedBy: 'Lan',
              uploaderAvatar: '/users/lan.png',
              size: '1.3 MB',
              status: 'indexed',
              date: '2025-11-25',
            },
            {
              id: '2',
              filename: 'hcm-food-data.json',
              uploadedBy: 'Toàn',
              uploaderAvatar: '/users/toan.png',
              size: '980 KB',
              status: 'pending',
              date: '2025-11-27',
            },
            {
              id: '3',
              filename: 'danang-history.txt',
              uploadedBy: 'Phúc',
              uploaderAvatar: '/users/phuc.png',
              size: '421 KB',
              status: 'failed',
              date: '2025-11-27',
            },
          ]}
        />
        <PaginationCustom
          totalPages={5}
          currentPage={1}
          onPageChange={(page) => console.log('Go to page:', page)}
          className="mb-4"
        />
      </div>
    </div>
  )
}
