// src/components/Layouts/PublicLayoutClient.tsx
"use client";

import "@/css/satoshi.css";
import "@/css/style.css";

import ClientProvidersWrapper from "./ClientProvidersWrapper";

export default function PublicLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <ClientProvidersWrapper>
      <main className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white min-h-screen">
        {children}
      </main>
    </ClientProvidersWrapper>
  );
}
