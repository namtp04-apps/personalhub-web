import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface UserPreferences {
  locale: string | null;
  timezone: string | null;
  currency: string | null;
  setLocale: (locale: string) => void;
  setTimezone: (timezone: string) => void;
  setCurrency: (currency: string) => void;
}

export const useUserPreferences = create<UserPreferences>()(
  persist(
    (set) => ({
      currency: null,
      locale: null,
      timezone: null,
      setCurrency(currency) {
        set({
          currency,
        });
      },
      setLocale(locale) {
        set({
          locale,
        });
      },
      setTimezone(timezone) {
        set({
          timezone,
        });
      },
    }),
    {
      name: 'user-preference-storage',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        locale: state.locale,
        timezone: state.timezone,
        currency: state.currency,
      }),
    },
  ),
);
