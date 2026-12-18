import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { useRequestPasswordReset, useVerifyPasswordResetByOtp } from '@repo/api';
import { toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from '@repo/form';
import {
  verifyPasswordResetByOtpDefaultValues,
  verifyPasswordResetByOtpSchema,
} from '../../schemas/password-reset-schema';
import { zodResolver } from '@hookform/resolvers/zod';
export function useVerifyOtpPasswordReset() {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: verifyPasswordResetByOtpDefaultValues,
    resolver: zodResolver(verifyPasswordResetByOtpSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  const verify = useVerifyPasswordResetByOtp({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);
        navigate({
          to: '/password-reset/reset',
        });
      },
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
    },
  });

  const resendPasswordReset = useRequestPasswordReset({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);
      },
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    if (!authFlowStore.email) {
      throw new Error('Email is required for this request.');
    }
    verify.mutate({
      data: {
        email: authFlowStore.email,
        otp: data.otp,
      },
    });
  });

  const onResend = () => {
    if (!authFlowStore.email) {
      throw new Error('Email is required for this request.');
    }
    resendPasswordReset.mutate({
      data: {
        email: authFlowStore.email,
      },
    });
  };

  return {
    forgotEmail: authFlowStore.email,
    onSubmit,
    form,
    isPending: verify.isPending,
    onResend,
  };
}
