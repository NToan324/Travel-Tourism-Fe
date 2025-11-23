import z from 'zod'

export const authSchema = {
  login: z.object({
    email: z.string().min(1, 'Email must be provided').email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
  }),

  register: z
    .object({
      fullName: z.string().min(3, 'Full name must be at least 3 characters'),
      email: z.string().min(1, 'Email is required').email('Invalid email format'),
      password: z.string().min(6, 'Password must be at least 6 characters'),
      confirmPassword: z.string().min(6, 'Confirm password is required'),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Passwords do not match',
      path: ['confirmPassword'],
    }),

  forgotPassword: z.object({
    email: z
      .string()
      .nonempty('Please enter your email')
      .regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Email is invalid'),
  }),
  resetPassword: z
    .object({
      confirmPassword: z
        .string()
        .nonempty('Please enter your confirm password')
        .min(6, 'Password must be at least 6 characters'),
      password: z.string().nonempty('Please enter your password').min(6, 'Password must be at least 6 characters'),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Passwords do not match',
      path: ['confirmPassword'],
    }),
}

export type LoginSchema = z.infer<typeof authSchema.login>
export type RegisterSchema = z.infer<typeof authSchema.register>
