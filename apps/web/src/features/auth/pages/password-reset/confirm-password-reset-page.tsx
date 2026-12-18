import { Route } from '@/routes/_auth/password-reset/confirm.$token';
import { useConfirmPasswordReset } from '../../hooks/password-reset/use-confirm-password-reset';
import { AppLoading, ErrorState } from '@/shared/components/feedback';

export const ConfirmPasswordResetPage = () => {
  const { token } = Route.useParams();
  const { error, isError, isPending, onConfirm } = useConfirmPasswordReset(token);
  if (isPending) return <AppLoading />;
  if (isError) return <ErrorState onRetry={() => console.log('Callback')} type="unknown" />;

  return null;
};
