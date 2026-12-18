import z from 'zod';

export const registerSchema = z.object({
  email: z.email('Email không đúng định dạng').min(8, 'Email phải có ít nhất 8 ký tự'),
  password: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự'),
  confirmPassword: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự'),
  firstName: z.string(),
  lastName: z.string(),
  dob: z.string(),
  timezone: z.string(),
});

export type RegisterSchemaValues = z.infer<typeof registerSchema>;

export const registerDefaultValues: RegisterSchemaValues = {
  email: '',
  confirmPassword: '',
  dob: '',
  firstName: '',
  lastName: '',
  password: '',
  timezone: 'UTC',
};
