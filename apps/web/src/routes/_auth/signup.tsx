import { RegisterPage } from '@/features/auth/pages/register-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/signup')({
  component: RouteComponent,
});

function RouteComponent() {
  return <RegisterPage />;
}
