'use client'

import { useRouter } from 'next/navigation'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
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
        toastSuccess('Đăng nhập thành công!')
      } else {
        toastError('Đăng nhập với Google thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình đăng nhập với Google. Vui lòng thử lại.')
      }
    },
  })

  const googleCalendarAuthenticate = useMutation({
    mutationKey: ['googleCalendarAuthenticate'],
    mutationFn: () => authService.googleCalendarAuthenticate(),
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình xác thực Google Calendar. Vui lòng thử lại.')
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
        toastSuccess('Đăng nhập thành công!')
      } else {
        toastError('Đăng nhập thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      console.log('Signin response:', error)
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình đăng nhập. Vui lòng thử lại.')
      }
    },
  })

  const signup = useMutation({
    mutationKey: ['signup'],
    mutationFn: (payload: Signup) => authService.signup(payload),
    onSuccess: (response) => {
      if (response.data) {
        toastSuccess('Đăng ký thành công! Vui lòng đăng nhập.')
        router.push('/signin')
      } else {
        toastError('Đăng ký thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình đăng ký. Vui lòng thử lại.')
      }
    },
  })

  const changePassword = useMutation({
    mutationKey: ['changePassword'],
    mutationFn: (payload: ChangePassword) => authService.changePassword(payload),
    onSuccess: (response) => {
      if (response.data !== null) {
        toastSuccess('Đổi mật khẩu thành công!')
      } else {
        toastError('Đổi mật khẩu thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình đổi mật khẩu. Vui lòng thử lại.')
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
        toastSuccess('OTP đã được gửi đến địa chỉ email của bạn!')
      } else {
        toastError('Yêu cầu thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình gửi yêu cầu. Vui lòng thử lại.')
      }
    },
  })

  const resendOtp = useMutation({
    mutationKey: ['resendOtp'],
    mutationFn: (userId: string) => authService.resendOtp(userId),
    onSuccess: (response) => {
      if (response.data.userId !== null) {
        toastSuccess('OTP đã được gửi đến địa chỉ email của bạn!')
      } else {
        toastError('Yêu cầu thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình gửi yêu cầu. Vui lòng thử lại.')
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
        toastSuccess('Xác minh thành công! Bạn có thể đặt lại mật khẩu của mình.')
        router.push('/reset-password')
      } else {
        toastError('Xác minh thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình xác minh. Vui lòng thử lại.')
      }
    },
  })

  const resetPassword = useMutation({
    mutationKey: ['resetPassword'],
    mutationFn: (payload: ResetPassword) => authService.resetPassword(payload),
    onSuccess: (response) => {
      if (response.data !== null) {
        toastSuccess('Đặt lại mật khẩu thành công! Vui lòng đăng nhập bằng mật khẩu mới của bạn.')
        router.push('/signin')
        localStorage.removeItem('forgotPasswordUserId')
      } else {
        toastError('Đặt lại mật khẩu thất bại! Vui lòng thử lại.')
      }
    },
    onError: (error: IHttpErrorResponseDto) => {
      if (error.message) {
        toastError(`${error.message}`)
      } else {
        toastError('Đã xảy ra lỗi trong quá trình đặt lại mật khẩu. Vui lòng thử lại.')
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
    googleCalendarAuthenticate,
  }
}
