import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { template: "%s | OÍDO", default: "Dashboard | OÍDO" },
  description: "Área privada del Dashboard OÍDO.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  auth(); // Protege el dashboard
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {children}
    </div>
  );
}
