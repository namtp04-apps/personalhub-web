import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import { passwordResetDefaultValues, passwordResetSchema } from '../schemas';

export function usePasswordResetForm() {
  return useForm({
    defaultValues: passwordResetDefaultValues,
    resolver: zodResolver(passwordResetSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}
