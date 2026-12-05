import { Route } from '@/routes/_auth/account-verifications/confirm.$token';
import { useVerifyAccountByToken } from '@repo/api';
import { toast } from '@repo/ui';
import { useEffect } from 'react';
export const ConfirmAccountVerificationPage = () => {
  const { token } = Route.useParams();

  const verifyAccount = useVerifyAccountByToken({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);
      },
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
    },
  });

  const handleVerifyAccount = () => {
    verifyAccount.mutate({
      data: {
        token: token,
      },
    });
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    handleVerifyAccount();
  }, [token]);

  return <div>ConfirmAccountVerificationPage</div>;
};
