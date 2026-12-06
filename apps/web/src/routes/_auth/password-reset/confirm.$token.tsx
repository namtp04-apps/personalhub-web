import { ConfirmPasswordResetPage } from '@/features/auth';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/password-reset/confirm/$token')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ConfirmPasswordResetPage />;
}
