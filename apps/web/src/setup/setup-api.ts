import { refreshAccessToken } from '@/features/auth/api/refresh-access-token';
import { setupApiInterceptors } from '@/shared/api';
import { useAuthStore } from '@/stores/auth/auth-store';

export const setupApi = () => {
  return setupApiInterceptors({
    getAccessToken: () => useAuthStore.getState().accessToken,
    onRefreshFailed: () => {
      useAuthStore.getState().clearAuth();
    },
    refreshAccessToken: refreshAccessToken,
  });
};
