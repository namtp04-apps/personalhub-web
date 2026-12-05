import { ConfirmAccountVerificationPage } from '@/features/auth';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/account-verifications/confirm/$token')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ConfirmAccountVerificationPage />;
}
