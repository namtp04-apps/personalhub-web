import { useAuthStore } from '@/stores/auth/auth-store';
import { useLogout as useLogoutApi } from '@repo/api';
import { toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import { useCallback } from 'react';

export function useLogout() {
  const navigate = useNavigate();
  const authStore = useAuthStore();

  const logout = useLogoutApi({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: () => {
        authStore.clearAuth();

        navigate({
          to: '/',
        });
      },
    },
  });

  const onLogout = useCallback(() => {
    logout.mutate();
  }, []);

  return {
    onLogout,
  };
}
