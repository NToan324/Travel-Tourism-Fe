import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import userService from '@/services/user.service'
import { UpdateProfilePayload } from '@/types/user.type'

interface ProfileProps {
  onClose: () => void
}

export const useUpdateProfile = (props: ProfileProps) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['updateProfile'],
    mutationFn: (payload: Partial<UpdateProfilePayload>) => userService.updateProfile(payload),
    onSuccess: (response) => {
      if (response.data) {
        queryClient.invalidateQueries({ queryKey: ['profile'] })
        toastSuccess('Profile updated successfully!')
      } else {
        toastError('Profile update failed! Please try again.')
      }
      props.onClose()
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during profile update. Please try again.')
      }
      props.onClose()
    },
  })
}
