import { useAuthFlowStore } from '@/stores/auth/auth-flow-store';
import { useVerifyPasswordResetByToken } from '@repo/api';
import { toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import { useCallback, useEffect } from 'react';

export function useConfirmPasswordReset(token: string) {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const confirm = useVerifyPasswordResetByToken({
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

  const onConfirm = useCallback(() => {
    if (authFlowStore.email) {
      confirm.mutate({
        data: {
          email: authFlowStore.email,
          token: token,
        },
      });
    }
  }, [token, authFlowStore.email]);

  useEffect(() => {
    onConfirm();
  }, [token]);

  return {
    isPending: confirm.isPending,
    isError: confirm.isError,
    error: confirm.error,
    onConfirm,
  };
}
