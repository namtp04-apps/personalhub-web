"use client";

import type { ReactNode } from "react";
import type { ExpenseResult } from '@repo/api';
 interface ButtonProps {
  children: ReactNode;
  className?: string;
  appName: string;
}

export const Button = ({ children, className, appName }: ButtonProps) => {

  const expense: ExpenseResult = {
    
  }

  return (
    <button
      className={className}
      onClick={() => alert(`Hello from your ${appName} app!`)}
    >
      {children}
    </button>
  );
};
