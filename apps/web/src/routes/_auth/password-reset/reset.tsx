import { ResetPasswordPage } from '@/features/auth';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/password-reset/reset')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ResetPasswordPage />;
}
