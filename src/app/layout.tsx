// src/app/layout.tsx
import "@/css/satoshi.css";
import "@/css/style.css";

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
      <body className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
        {children}
      </body>
    </html>
  );
}
