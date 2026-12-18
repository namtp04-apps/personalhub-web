import { useLogout } from '@/features/auth/hooks/use-logout';
import { UserProvider } from '@/providers/user-provider';
import { useAuthStore } from '@/stores/auth/auth-store';
import { getGetProfileQueryOptions } from '@repo/api';
import { Button } from '@repo/ui';
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated')({
  component: RouteComponent,
  beforeLoad: ({ location }) => {
    const { isAuthenticated } = useAuthStore.getState();

    if (!isAuthenticated) {
      useAuthStore.getState().setRedirect(location.href);
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },
  loader: async ({ context }) => {
    const profile = await context.queryClient.query({ ...getGetProfileQueryOptions(), staleTime: 'static' });

    return {
      profile: profile.data,
    };
  },
});

function RouteComponent() {
  const { profile } = Route.useLoaderData();
  const { isAuthenticated } = useAuthStore();
  const { onLogout } = useLogout();

  return (
    <UserProvider profile={profile}>
      {isAuthenticated && (
        <Button variant="ghost" onPress={onLogout}>
          Logout
        </Button>
      )}
      <Outlet />
    </UserProvider>
  );
}
