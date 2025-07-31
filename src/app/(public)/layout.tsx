// src/app/(public)/layout.tsx

import PublicHeader from "@/components/PublicHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OÍDO – Tu plataforma personal",
  description: "Gestiona tus turnos, horas y pagos en hostelería.",
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors">
      <PublicHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">{children}</main>
    </div>
  );
}
