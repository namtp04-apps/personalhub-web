import z from 'zod';

export const passwordResetSchema = z.object({
  email: z.email('Email không đúng định dạng').min(8, 'Email phải có ít nhất 8 ký tự'),
});

export type PasswordResetSchemaValues = z.infer<typeof passwordResetSchema>;

export const passwordResetDefaultValues: PasswordResetSchemaValues = {
  email: '',
};

export const resetPasswordSchema = z.object({
  password: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự'),
  confirmPassword: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự'),
});

export type ResetPasswordSchemaValues = z.infer<typeof resetPasswordSchema>;

export const resetPasswordDefaultValues: ResetPasswordSchemaValues = {
  confirmPassword: '',
  password: '',
};

export const verifyPasswordResetByOtpSchema = z.object({
  otp: z.string().min(8, 'OTP phải có 8 ký tự'),
});

export type VerifyPasswordResetByOtpSchemaValues = z.infer<typeof verifyPasswordResetByOtpSchema>;

export const verifyPasswordResetByOtpDefaultValues: VerifyPasswordResetByOtpSchemaValues = {
  otp: '',
};
