import z from 'zod';

export const accountVerificationSchema = z.object({
  otp: z.string().min(8, 'OTP phải có 8 ký tự'),
});

export type AccountVerificationSchemaValues = z.infer<typeof accountVerificationSchema>;

export const accountVerificationDefaultValues: AccountVerificationSchemaValues = {
  otp: '',
};
