import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { queryClient } from "./configs";

import { Analytics } from "@vercel/analytics/react";
import { Toast } from "@repo/ui";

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
