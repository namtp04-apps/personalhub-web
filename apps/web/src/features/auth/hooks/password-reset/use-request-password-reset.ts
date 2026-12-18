import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from '@repo/form';
import { useRequestPasswordReset as useRequestPasswordResetApi } from '@repo/api';
import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { useNavigate } from '@tanstack/react-router';
import { toast } from '@repo/ui';
import { passwordResetDefaultValues, passwordResetSchema } from '../../schemas/password-reset-schema';

export function useRequestPasswordReset() {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const request = useRequestPasswordResetApi({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);

        navigate({
          to: '/password-reset/verify-otp',
        });
      },
    },
  });

  const form = useForm({
    defaultValues: passwordResetDefaultValues,
    resolver: zodResolver(passwordResetSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const onSubmit = form.handleSubmit(async (data) => {
    await request.mutateAsync({
      data: {
        email: data.email,
      },
    });
    authFlowStore.setEmail(data.email);
  });

  return {
    form,
    isPending: request.isPending,
    onSubmit,
  };
}
