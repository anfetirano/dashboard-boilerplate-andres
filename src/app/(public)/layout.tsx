import "@/css/satoshi.css";
import "@/css/style.css";

import { Providers } from "@/app/(private)/providers";
import type { Metadata } from "next";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export const metadata: Metadata = {
  title: {
    template: "%s | OÍDO",
    default: "OÍDO - Plataforma Personal",
  },
  description: "Bienvenido a OÍDO, tu herramienta personal para la hostelería.",
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
