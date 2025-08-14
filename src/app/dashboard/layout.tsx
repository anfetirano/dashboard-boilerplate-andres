// src/app/dashboard/layout.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { template: "%s | OÍDO", default: "Dashboard | OÍDO" },
  description: "Área privada del Dashboard OÍDO.",
};

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth(); // ← validación SSR
  if (!userId) {
    redirect("/welcome/auth/sign-in");
  }
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {children}
    </div>
  );
}
