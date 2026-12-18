import { Route } from '@/routes/_auth/account-verifications/confirm.$token';
import { useConfirmAccountVerification } from '../../hooks/account-verification/use-confirm-account-verification';
import { AppLoading, ErrorState } from '@/shared/components/feedback';
export const ConfirmAccountVerificationPage = () => {
  const { token } = Route.useParams();
  const { error, isError, isPending } = useConfirmAccountVerification(token);

  if (isPending) return <AppLoading />;
  if (isError) return <ErrorState type="unknown" />;

  return null;
};
