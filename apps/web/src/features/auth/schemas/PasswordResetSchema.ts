import z from 'zod';

export const passwordResetSchema = z.object({
  email: z.email('Email không đúng định dạng').min(8, 'Email phải có ít nhất 8 ký tự'),
});

export type PasswordResetSchemaValues = z.infer<typeof passwordResetSchema>;

export const passwordResetDefaultValues: PasswordResetSchemaValues = {
  email: '',
};
