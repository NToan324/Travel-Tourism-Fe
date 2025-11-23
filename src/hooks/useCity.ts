import { useQuery } from '@tanstack/react-query'

import cityService from '@/services/city.service'

export const useGetCities = () => {
  const page = 1
  const limit = 1000
  return useQuery({
    queryKey: ['cities', { page, limit }],
    queryFn: () => cityService.getCities({ page, limit }),
    select: (data) => {
      const allLocation = {
        name: 'Tất cả địa điểm',
        _id: 'all',
        country: '',
        description: '',
        image_urls: [] as string[],
      }
      const docs = [allLocation, ...data.data.docs]
      return {
        docs,
        pagination: data.data.pagination,
      }
    },
  })
}
