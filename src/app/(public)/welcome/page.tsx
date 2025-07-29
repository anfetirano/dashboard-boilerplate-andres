// src/app/welcome/page.tsx

import Image from "next/image";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <Image
        src="/assets/logos/main.svg"
        alt="Logo OÍDO"
        width={120}
        height={120}
        className="mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Bienvenido a OÍDO
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Tu asistente personal para organizar tu jornada en hostelería
      </p>
      <Link
        href="/auth/sign-in"
        className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
      >
        Acceder al sistema
      </Link>
    </main>
  );
}
