import { AccountVerificationPage } from '@/features/auth';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/account-verifications/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <AccountVerificationPage />;
}
