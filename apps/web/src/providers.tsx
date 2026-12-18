import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import { Analytics } from '@vercel/analytics/react';
import { Toast } from '@repo/ui';
import { queryClient } from './shared/lib/query';
interface Props {
  children: ReactNode;
}

export const AppProviders = ({ children }: Props) => {
  return (
    <>
      <Toast.Provider placement="top end" />
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      <Analytics />
    </>
  );
};
