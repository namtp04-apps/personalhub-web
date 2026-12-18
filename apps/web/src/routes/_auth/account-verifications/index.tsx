import { AccountVerificationPage } from '@/features/auth/pages/account-verification/account-verification-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/account-verifications/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <AccountVerificationPage />;
}
