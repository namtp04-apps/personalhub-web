import { zodResolver } from '@hookform/resolvers/zod';
import { applyServerFieldErrors, useForm } from '@repo/form';
import { useNavigate } from '@tanstack/react-router';
import { useLogin } from '@repo/api';
import { toast } from '@repo/ui';
import { useAuthStore } from '@/stores/auth/auth-store';
import { loginDefaultValues, loginSchema } from '../schemas/login-schema';
import { loginMapper } from '../mappers/login-mapper';

export function useLoginForm() {
  const authStore = useAuthStore();
  const navigate = useNavigate();

  const login = useLogin({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
        applyServerFieldErrors(form, error.response?.data.details);
      },
      onSuccess: (data) => {
        authStore.authenticated(data.data?.accessToken ?? null);

        const currentRedirect = authStore.redirect;
        navigate({
          to: currentRedirect ?? '/',
        });
      },
    },
  });

  const form = useForm({
    defaultValues: loginDefaultValues,
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const onSubmit = form.handleSubmit((data) => {
    login.mutate({
      data: loginMapper.toRequest(data),
    });
  });

  return {
    form,
    onSubmit,
    isPending: login.isPending,
  };
}
