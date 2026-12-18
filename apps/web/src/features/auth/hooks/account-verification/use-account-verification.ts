import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useResendAccountVerification, useVerifyAccountByOtp } from '@repo/api';
import { useForm } from '@repo/form';
import { toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import { accountVerificationDefaultValues, accountVerificationSchema } from '../../schemas/account-verification-schema';

export function useAccountVerification() {
  const navigate = useNavigate();
  const authFlowStore = useAuthFlowStore();

  const form = useForm({
    defaultValues: accountVerificationDefaultValues,
    resolver: zodResolver(accountVerificationSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const resendVerification = useResendAccountVerification({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);
      },
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
    },
  });
  const verify = useVerifyAccountByOtp({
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
    if (!authFlowStore.email) {
      throw new Error('Email is required for this request.');
    }
    verify.mutate({
      data: {
        otp: data.otp,
        email: authFlowStore.email,
      },
    });
  });

  const onResend = async () => {
    if (!authFlowStore.email) {
      throw new Error('Email is required for this request.');
    }
    await resendVerification.mutateAsync({
      data: {
        email: authFlowStore.email,
      },
    });
  };

  return {
    registerEmail: authFlowStore.email,
    form,
    isPending: verify.isPending,
    onSubmit,
    onResend,
  };
}
