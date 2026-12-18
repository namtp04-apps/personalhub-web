import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import { useNavigate } from '@tanstack/react-router';
import { useRegister } from '@repo/api';
import { toast } from '@repo/ui';
import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { registerDefaultValues, registerSchema } from '../schemas/register-schema';
import { registerMapper } from '../mappers/register-mapper';
export function useRegisterForm() {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const register = useRegister({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);
        authFlowStore.setEmail(data.data?.email ?? null);

        navigate({
          to: '/account-verifications',
        });
      },
    },
  });

  const form = useForm({
    defaultValues: registerDefaultValues,
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const onSubmit = form.handleSubmit((data) => {
    register.mutate({
      data: registerMapper.toRequest(data),
    });
  });

  return {
    onSubmit,
    form,
    isPending: register.isPending,
  };
}
