import Image from "next/image";
import Link from "next/link";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export default function WelcomePage() {
  return (
    <>
      <div className="absolute right-4 top-4 z-50">
        <ThemeToggleSwitch />
      </div>

      <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors">
        <Image
          src="/assets/logos/main.svg"
          alt="Logo OÍDO"
          width={120}
          height={120}
          className="mb-6"
        />
        <h1 className="text-4xl font-bold mb-4">
          Bienvenido a OÍDO
        </h1>
        <p className="text-lg mb-8">
          Tu asistente personal para organizar tu jornada en hostelería
        </p>
        <Link
          href="/auth/sign-in"
          className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
        >
          Acceder al sistema
        </Link>
      </main>
    </>
  );
}
