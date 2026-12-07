import { VerifyTokenPasswordResetPage } from '@/features/auth';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/password-reset/verify-token/$token')({
  component: RouteComponent,
});

function RouteComponent() {
  return <VerifyTokenPasswordResetPage />;
}
