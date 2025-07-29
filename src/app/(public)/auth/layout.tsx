import "@/css/satoshi.css";
import "@/css/style.css";

import { Providers } from "@/app/(private)/providers";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | OÍDO",
    default: "OÍDO - Accede al sistema",
  },
  description: "Inicia sesión en tu cuenta de OÍDO.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
        <Providers>
          {/* Quitamos el centrado vertical para no aplastar el SignIn */}
          {children}
        </Providers>
      </body>
    </html>
  );
}
