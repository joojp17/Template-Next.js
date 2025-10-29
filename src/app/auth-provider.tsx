"use client";

import { SessionProvider } from "next-auth/react";
import React from "react";
import { Toaster } from "sonner";
import { useTheme } from "next-themes";

interface Props {
  children: React.ReactNode;
  session: any; 
}

export default function AuthProvider({ children, session }: Props) {
  const { theme } = useTheme() as { theme: "light" | "dark" | "system" };
  return (
    <SessionProvider session={session}>
      {children}
      <Toaster 
        theme={theme}
        richColors
        position="bottom-right"
      />
    </SessionProvider>
  );
}