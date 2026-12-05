import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import { loginDefaultValues, loginSchema } from '../schemas';

export function useLoginForm() {
  return useForm({
    defaultValues: loginDefaultValues,
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}
