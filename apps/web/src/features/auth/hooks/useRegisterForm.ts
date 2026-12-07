import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import { registerDefaultValues, registerSchema } from '../schemas';
export function useRegisterForm() {
  return useForm({
    defaultValues: registerDefaultValues,
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
}
