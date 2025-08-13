// src/app/dashboard/layout.tsx
import { auth } from "@clerk/nextjs/server"; // <-- CAMBIO AQUÍ
import type { Metadata } from "next";
import { DashboardLayoutClient } from "@/components/Layouts/DashboardLayoutClient";

export const metadata: Metadata = {
  title: {
    template: "%s | OÍDO",
    default: "Dashboard | OÍDO",
  },
  description: "Dashboard privado de la plataforma OÍDO para trabajadores de hostelería.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  auth(); // protección por servidor

  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
