import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
  redirect: string | null;
  clearAuth: () => void;
  authenticated: (token: string | null) => void;
  setRedirect: (redirect: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      redirect: null,
      isAuthenticated: false,
      accessToken: null,
      setRedirect(redirect) {
        set({
          redirect,
        });
      },
      authenticated: (accessToken) =>
        set({
          accessToken,
          isAuthenticated: true,
        }),
      clearAuth: () => set({ accessToken: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
        redirect: state.redirect,
      }),
    },
  ),
);
