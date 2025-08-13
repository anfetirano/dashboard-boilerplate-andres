"use client";

import { ThemeProvider } from "next-themes";

// Si más adelante quieres agregar SidebarProvider u otros, lo haces aquí
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
