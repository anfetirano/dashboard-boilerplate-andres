import type { Metadata } from "next";
import PublicLayoutClient from "@/components/Layouts/PublicLayoutClient";

export const metadata: Metadata = {
  title: {
    template: "%s | OÍDO",
    default: "OÍDO - Plataforma Personal",
  },
  description: "Bienvenido a OÍDO, tu herramienta personal para la hostelería.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PublicLayoutClient>{children}</PublicLayoutClient>;
}
