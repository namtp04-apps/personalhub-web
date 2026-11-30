import { QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { queryClient } from "./configs";
import { Toast } from "@heroui/react";

import "./styles.css";
import { Analytics } from "@vercel/analytics/react";

interface Props {
  children: React.ReactNode;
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
