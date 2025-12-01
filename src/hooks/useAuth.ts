import { useRouter } from 'next/navigation'
import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query'
import { jwtDecode } from 'jwt-decode'

import { toastError, toastSuccess } from '@/components/main/toastify'
import { ROLE } from '@/constant'
import { IHttpErrorResponseDto } from '@/http/types/http.response'
import authService from '@/services/auth.service'
import { useAuthStore } from '@/stores/auth.store'
import { ChangePassword, ResetPassword, Signin, Signup, VerifyCode } from '@/types/auth.type'

export function useAuth() {
  const router = useRouter()
  const authStore = useAuthStore()
  const queryClient = useQueryClient()
  const accessToken = authStore.getAccessTokenCookie()

  const getMeById = useQuery({
    queryKey: ['profile'],
    queryFn: () => authService.getMeById(),
    enabled: !!accessToken,
  })

  const signinWithGoogle = useMutation({
    mutationKey: ['signinWithGoogle'],
    mutationFn: (token: string) => authService.signinWithGoogle(token),
    onSuccess: async (response) => {
      if (response.data) {
        const { accessToken, refreshToken, user } = response.data

        authStore.storeAccessTokenCookie(accessToken)
        authStore.storeRefreshTokenCookie(refreshToken)
        authStore.setUser(user)

        queryClient.invalidateQueries({ queryKey: ['profile'] })

        const role = jwtDecode<{ role: string }>(accessToken).role
        if (role === ROLE.ADMIN) {
          router.push('/admin')
        } else {
          router.push('/')
        }
        toastSuccess('Signin with Google successful!')
      } else {
        toastError('Signin with Google failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during signin with Google. Please try again.')
      }
    },
  })

  const signin = useMutation({
    mutationKey: ['signin'],
    mutationFn: (payload: Signin) => authService.signin(payload),
    onSuccess: async (response) => {
      if (response.data) {
        const { accessToken, refreshToken, user } = response.data

        authStore.storeAccessTokenCookie(accessToken)
        authStore.storeRefreshTokenCookie(refreshToken)
        authStore.setUser(user)

        queryClient.invalidateQueries({ queryKey: ['profile'] })

        const role = jwtDecode<{ role: string }>(accessToken).role
        if (role === ROLE.ADMIN) {
          router.push('/admin')
        } else {
          router.push('/')
        }
        toastSuccess('Signin successful!')
      } else {
        toastError('Signin failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      console.log('Signin response:', error)
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during signin. Please try again.')
      }
    },
  })

  const signup = useMutation({
    mutationKey: ['signup'],
    mutationFn: (payload: Signup) => authService.signup(payload),
    onSuccess: (response) => {
      if (response.data) {
        toastSuccess('Signup successful! Please log in.')
        router.push('/signin')
      } else {
        toastError('Signup failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during signup. Please try again.')
      }
    },
  })

  const changePassword = useMutation({
    mutationKey: ['changePassword'],
    mutationFn: (payload: ChangePassword) => authService.changePassword(payload),
    onSuccess: (response) => {
      if (response.data !== null) {
        toastSuccess('Change password successful!')
      } else {
        toastError('Change password failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during changing password. Please try again.')
      }
    },
  })

  const forgotPassword = useMutation({
    mutationKey: ['forgotPassword'],
    mutationFn: (email: string) => authService.forgotPassword(email),
    onSuccess: (response) => {
      if (response.data.userId !== null) {
        sessionStorage.setItem('forgotPasswordUserId', response.data.userId)
        router.push(`/verify-code`)
        toastSuccess('OTP sent to your email address!')
      } else {
        toastError('Request failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during the request. Please try again.')
      }
    },
  })

  const resendOtp = useMutation({
    mutationKey: ['resendOtp'],
    mutationFn: (userId: string) => authService.resendOtp(userId),
    onSuccess: (response) => {
      if (response.data.userId !== null) {
        toastSuccess('OTP sent to your email address!')
      } else {
        toastError('Request failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during the request. Please try again.')
      }
    },
  })

  const verifyOtp = useMutation({
    mutationKey: ['verifyOtp'],
    mutationFn: (payload: VerifyCode) => authService.verifyOtp(payload),
    onSuccess: (response) => {
      if (response.data.resetToken) {
        sessionStorage.setItem('resetToken', response.data.resetToken)
        sessionStorage.removeItem('forgotPasswordUserId')
        toastSuccess('Verification successful! You can now reset your password.')
        router.push('/reset-password')
      } else {
        toastError('Verification failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during verification. Please try again.')
      }
    },
  })

  const resetPassword = useMutation({
    mutationKey: ['resetPassword'],
    mutationFn: (payload: ResetPassword) => authService.resetPassword(payload),
    onSuccess: (response) => {
      if (response.data !== null) {
        toastSuccess('Password reset successful! Please log in with your new password.')
        router.push('/signin')
        localStorage.removeItem('forgotPasswordUserId')
      } else {
        toastError('Password reset failed! Please try again.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Error occurred during password reset. Please try again.')
      }
    },
  })

  return {
    getMeById,
    signin,
    signup,
    resendOtp,
    changePassword,
    forgotPassword,
    verifyOtp,
    resetPassword,
    signinWithGoogle,
  }
}
