// src/app/layout.tsx
import "@/css/satoshi.css";
import "@/css/style.css";

import PublicLayoutClient from "@/components/Layouts/PublicLayoutClient";

export const metadata = {
  title: "OÍDO App",
  description: "Organiza tu jornada en cocina",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <PublicLayoutClient>{children}</PublicLayoutClient>
      </body>
    </html>
  );
}
