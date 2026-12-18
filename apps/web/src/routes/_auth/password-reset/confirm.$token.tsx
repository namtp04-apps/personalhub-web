import { ConfirmPasswordResetPage } from '@/features/auth/pages/password-reset/confirm-password-reset-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/password-reset/confirm/$token')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ConfirmPasswordResetPage />;
}
