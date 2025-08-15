// src/app/dashboard/layout.tsx
import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: { template: "%s | OÍDO", default: "Dashboard | OÍDO" },
  description: "Área privada del Dashboard OÍDO.",
};

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const { userId } = await auth(); // ← IMPORTANTE: await
  if (!userId) {
    redirect("/welcome/auth/sign-in");
  }
  return <>{children}</>;
}
