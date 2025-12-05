export interface Signup {
  email: string
  password: string
  fullName: string
}

export interface SigninResponse {
  accessToken: string
  refreshToken: string
  user: User
}

export interface ChangePassword {
  oldPassword: string
  newPassword: string
}

export interface Signin {
  email: string
  password: string
}

export interface VerifyCode {
  userId: string
  otp: string
}

export interface ResetPassword {
  resetToken: string
  password: string
}

export interface User {
  id: string
  email: string
  fullName: string
  address: string
  avatar: string
  role: string
  createdAt: string
  updatedAt: string
}

export interface ForgotPasswordResponse {
  userId: string
  expireIn: number
}

export interface GoogleCalendarAuthenticateResponse {
  url?: string
}
