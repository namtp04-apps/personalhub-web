import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { useNavigate } from '@tanstack/react-router';
import { useResetPassword as useResetPasswordApi } from '@repo/api';
import { toast } from '@repo/ui';
import { useForm } from '@repo/form';
import { resetPasswordDefaultValues, resetPasswordSchema } from '../../schemas/password-reset-schema';
import { zodResolver } from '@hookform/resolvers/zod';
export function useResetPassword() {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: resetPasswordDefaultValues,
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const resetPassword = useResetPasswordApi({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);
        authFlowStore.clear();

        navigate({
          to: '/',
        });
      },
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    resetPassword.mutate({
      data: {
        confirmPassword: data.confirmPassword,
        newPassword: data.password,
      },
    });
  });

  return {
    form,
    isPending: resetPassword.isPending,
    onSubmit,
  };
}
