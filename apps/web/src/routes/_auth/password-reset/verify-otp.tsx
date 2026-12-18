import { VerifyOtpPasswordResetPage } from '@/features/auth/pages/password-reset/verify-otp-password-reset-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/password-reset/verify-otp')({
  component: RouteComponent,
});

function RouteComponent() {
  return <VerifyOtpPasswordResetPage />;
}
