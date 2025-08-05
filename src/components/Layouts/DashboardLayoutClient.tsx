"use client";

import "flatpickr/dist/flatpickr.min.css";
import "jsvectormap/dist/jsvectormap.css";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Sidebar } from "@/components/Layouts/sidebar";
import { Header } from "@/components/Layouts/header";
import NextTopLoader from "nextjs-toploader";
import { Providers } from "@/app/dashboard/providers";

export function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  // Redirección si el usuario no está autenticado
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/welcome/auth/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  // Mientras carga el estado del usuario, no renderiza nada
  if (!isLoaded || !isSignedIn) {
    return null; // Puedes poner un spinner si quieres
  }

  return (
    <Providers>
      <NextTopLoader color="#5750F1" showSpinner={false} />
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="w-full bg-gray-2 dark:bg-[#020d1a]">
          <Header />
          <main className="isolate mx-auto w-full max-w-screen-2xl overflow-hidden p-4 md:p-6 2xl:p-10">
            {children}
          </main>
        </div>
      </div>
    </Providers>
  );
}
