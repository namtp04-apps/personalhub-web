import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { useVerifyAccountByToken } from '@repo/api';
import { toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export function useConfirmAccountVerification(token: string) {
  const navigate = useNavigate();
  const authFlowStore = useAuthFlowStore();

  const verifyAccount = useVerifyAccountByToken({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);

        navigate({
          to: '/',
        });
      },
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
    },
  });

  const onVerify = () => {
    if (!authFlowStore.email) {
      throw new Error('Email is required for this request.');
    }
    verifyAccount.mutate({
      data: {
        token: token,
        email: authFlowStore.email,
      },
    });
  };

  useEffect(() => {
    onVerify();
  }, [token]);

  return {
    isPending: verifyAccount.isPending,
    isError: verifyAccount.isError,
    error: verifyAccount.error,
  };
}
