import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import {
  passwordResetDefaultValues,
  passwordResetSchema,
  resetPasswordDefaultValues,
  resetPasswordSchema,
  verifyPasswordResetByOtpDefaultValues,
  verifyPasswordResetByOtpSchema,
} from '../schemas';

export function usePasswordResetForm() {
  return useForm({
    defaultValues: passwordResetDefaultValues,
    resolver: zodResolver(passwordResetSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}

export function useResetPasswordForm() {
  return useForm({
    defaultValues: resetPasswordDefaultValues,
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}

export function useVerifyPasswordResetByOtp() {
  return useForm({
    defaultValues: verifyPasswordResetByOtpDefaultValues,
    resolver: zodResolver(verifyPasswordResetByOtpSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}
