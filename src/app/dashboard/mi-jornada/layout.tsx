import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mi jornada",
};

export default function MiJornadaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
