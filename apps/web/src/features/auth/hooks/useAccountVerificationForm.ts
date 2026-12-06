import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import { accountVerificationDefaultValues, accountVerificationSchema } from '../schemas';

export function useAccountVerificationForm() {
  return useForm({
    defaultValues: accountVerificationDefaultValues,
    resolver: zodResolver(accountVerificationSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}
