import { RoutePending } from '@/components/router';
import { Outlet, createRootRoute } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: RootComponent,
  pendingComponent: RoutePending,
});

function RootComponent() {
  return <Outlet />;
}
