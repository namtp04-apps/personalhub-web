import { useAuthStore } from '@/stores/auth';
import { setupApiInterceptors } from './SetupApiInterceptors';

export const setupApi = () => {
  setupApiInterceptors(() => {
    useAuthStore.getState().setAccessToken(null);
    window.location.href = '/login';
  });
};
