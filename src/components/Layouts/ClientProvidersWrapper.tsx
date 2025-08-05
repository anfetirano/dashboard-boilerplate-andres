"use client";

import { usePathname } from "next/navigation";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Providers } from "@/app/dashboard/providers";

export default function ClientProvidersWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isDashboard = pathname?.startsWith("/dashboard");

  if (isDashboard) {
    return (
      <>
        <SignedIn>
          <Providers>{children}</Providers>
        </SignedIn>
        <SignedOut>
          <div className="min-h-screen flex items-center justify-center text-center">
            <p className="text-xl text-gray-600">Debes iniciar sesión para acceder.</p>
          </div>
        </SignedOut>
      </>
    );
  }

  // En rutas públicas, sin protección
  return <Providers>{children}</Providers>;
}
