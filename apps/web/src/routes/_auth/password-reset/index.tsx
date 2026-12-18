import { PasswordResetPage } from '@/features/auth/pages/password-reset/password-reset-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/password-reset/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <PasswordResetPage />;
}
