import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthFlowState {
  email: string | null;
  setEmail: (email: string | null) => void;
  clear: () => void;
}

export const useAuthFlowStore = create<AuthFlowState>()(
  persist(
    (set) => ({
      email: null,

      setEmail: (email) => set({ email }),

      clear: () => set({ email: null }),
    }),
    {
      name: 'auth-flow-storage',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        email: state.email,
      }),
    },
  ),
);
