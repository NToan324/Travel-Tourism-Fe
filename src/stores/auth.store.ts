import Cookies from 'js-cookie'
import { jwtDecode } from 'jwt-decode'
import { create } from 'zustand'

import { User } from '@/types/auth.type'

export interface AuthState {
  user: User | null
  accessToken: string
  refreshToken: string

  setUser: (user: User | null) => void
  setAccessToken: (token: string) => void
  setRefreshToken: (token: string) => void

  logout: () => void

  storeAccessTokenCookie: (token: string) => void
  storeRefreshTokenCookie: (token: string) => void
  getAccessTokenCookie: () => string | undefined
  getRefreshTokenCookie: () => string | undefined
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: '',
  refreshToken: '',

  setUser: (user) => set(() => ({ user })),
  setAccessToken: (token) => set(() => ({ accessToken: token })),
  setRefreshToken: (token) => set(() => ({ refreshToken: token })),

  storeAccessTokenCookie: (token) => {
    const exp = jwtDecode<{ exp: number }>(token).exp * 1000
    Cookies.set('accessToken', token, { expires: new Date(exp) })
  },
  storeRefreshTokenCookie: (token) => {
    const exp = jwtDecode<{ exp: number }>(token).exp * 1000
    Cookies.set('refreshToken', token, { expires: new Date(exp) })
  },
  getAccessTokenCookie: () => {
    return Cookies.get('accessToken')
  },
  getRefreshTokenCookie: () => {
    return Cookies.get('refreshToken')
  },

  logout: () => {
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    set(() => ({
      user: null,
    }))
  },
}))
