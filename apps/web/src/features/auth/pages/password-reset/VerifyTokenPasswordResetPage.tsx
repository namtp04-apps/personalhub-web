import { RoutePending } from '@/components/router';
import { Route } from '@/routes/_auth/password-reset/verify-token.$token';
import { useVerifyPasswordResetByToken } from '@repo/api';
import { toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import { useCallback, useEffect } from 'react';

export const VerifyTokenPasswordResetPage = () => {
  const { token } = Route.useParams();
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

  const handleConfirm = useCallback(() => {
    confirm.mutate({
      data: {
        email: 'nam71441@gmail.com',
        token: token,
      },
    });
  }, [token]);

  useEffect(() => {
    handleConfirm();
  }, [token]);

  return <RoutePending />;
};
