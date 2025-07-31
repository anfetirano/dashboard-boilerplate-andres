// src/components/PublicHeader.tsx

"use client";

import Link from "next/link";
import Image from "next/image";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export default function PublicHeader() {
  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 py-4 px-4 sm:px-6 bg-white dark:bg-gray-950 flex justify-between items-center">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/assets/logos/main.svg"
          alt="Logo OÍDO"
          width={40}
          height={40}
        />
        <span className="font-bold text-xl text-gray-900 dark:text-white">
          OÍDO
        </span>
      </Link>

      {/* Navegación + Tema */}
      <div className="flex items-center gap-6">
        <Link
          href="/welcome"
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
        >
          Inicio
        </Link>
        <Link
          href="/auth/sign-in"
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
        >
          Ingresar
        </Link>

        <ThemeToggleSwitch />
      </div>
    </header>
  );
}
