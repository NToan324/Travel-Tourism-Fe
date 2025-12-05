import z from 'zod'

export const authSchema = {
  login: z.object({
    email: z.string().min(1, 'Vui lòng nhập email').email('Định dạng email không hợp lệ'),
    password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
  }),

  register: z
    .object({
      fullName: z.string().min(3, 'Họ và tên phải có ít nhất 3 ký tự'),
      email: z.string().min(1, 'Vui lòng nhập email').email('Định dạng email không hợp lệ'),
      password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
      confirmPassword: z.string().min(6, 'Vui lòng nhập lại mật khẩu'),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Mật khẩu không khớp',
      path: ['confirmPassword'],
    }),

  forgotPassword: z.object({
    email: z
      .string()
      .nonempty('Vui lòng nhập email')
      .regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Định dạng email không hợp lệ'),
  }),
  resetPassword: z
    .object({
      confirmPassword: z.string().nonempty('Vui lòng nhập lại mật khẩu').min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
      password: z.string().nonempty('Vui lòng nhập mật khẩu').min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Mật khẩu không khớp',
      path: ['confirmPassword'],
    }),

  changePasswordSchema: z
    .object({
      oldPassword: z.string().min(1, 'Vui lòng nhập mật khẩu hiện tại'),
      newPassword: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
      confirmPassword: z.string().min(6, 'Vui lòng nhập lại mật khẩu mới'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: 'Mật khẩu xác nhận không khớp',
      path: ['confirmPassword'],
    }),
}

export type LoginSchema = z.infer<typeof authSchema.login>
export type RegisterSchema = z.infer<typeof authSchema.register>
export type ForgotPasswordSchema = z.infer<typeof authSchema.forgotPassword>
export type ResetPasswordSchema = z.infer<typeof authSchema.resetPassword>
export type ChangePasswordSchema = z.infer<typeof authSchema.changePasswordSchema>
