// src/components/Layouts/ClientProvidersWrapper.tsx
"use client";

import { Providers } from "@/app/dashboard/providers";

export default function ClientProvidersWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Providers>{children}</Providers>;
}
