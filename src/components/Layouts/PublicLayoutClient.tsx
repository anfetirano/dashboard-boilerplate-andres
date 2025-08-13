"use client";

import ClientProvidersWrapper from "./ClientProvidersWrapper";

export default function PublicLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <ClientProvidersWrapper>
      <main className="min-h-screen bg-white text-gray-900">
        {children}
      </main>
    </ClientProvidersWrapper>
  );
}
