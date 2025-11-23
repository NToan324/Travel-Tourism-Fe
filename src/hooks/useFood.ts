import { useQuery } from '@tanstack/react-query'

import foodService from '@/services/food.service'

export const useGetFoods = () => {
  return useQuery({
    queryKey: ['foods'],
    queryFn: () => foodService.getFoods(),
  })
}

export const useGetFoodById = (id: string) => {
  return useQuery({
    queryKey: ['food', id],
    queryFn: () => foodService.getFoodById(id),
    enabled: !!id,
  })
}
