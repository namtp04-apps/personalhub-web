import z from 'zod';

export const loginSchema = z.object({
  email: z.string('Email không đúng định dạng').min(8, 'Email phải có ít nhất 8 ký tự'),
  password: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự').nonempty('Mật khẩu không được để trống'),
});

export type LoginSchemaValues = z.infer<typeof loginSchema>;

export const loginDefaultValues: LoginSchemaValues = {
  email: '',
  password: '',
};
