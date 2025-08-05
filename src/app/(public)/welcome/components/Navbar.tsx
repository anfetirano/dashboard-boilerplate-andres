"use client";

import Link from "next/link";
import Image from "next/image";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export default function Navbar() {
  return (
    <header className="z-30 mt-2 w-full md:mt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-white dark:bg-gray-900 px-3 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] after:absolute after:inset-0 after:-z-10 after:backdrop-blur-xs">
          
          {/* Logo */}
          <div className="flex flex-1 items-center">
            <Link href="/">
              <Image
                src="/assets/logos/main.svg"
                alt="Logo OÍDO"
                width={40}
                height={40}
                className="hover:opacity-80 transition"
              />
            </Link>
          </div>

          {/* Botones + toggle */}
          <div className="flex items-center gap-3">
            {/* Botón Sign In */}
            <Link
              href="/welcome/auth/sign-in"
              className="btn-sm relative bg-transparent border border-gray-700 dark:border-gray-500 text-gray-700 dark:text-gray-300 px-4 py-1.5 rounded-md transition hover:bg-gray-100 dark:hover:bg-gray-800/60"
            >
              Acceder
            </Link>

            {/* Botón Register */}
            <Link
              href="/welcome/auth/sign-up"
              className="btn-sm px-4 py-1.5 rounded-md text-white bg-gradient-to-tr from-indigo-600 to-indigo-500 shadow hover:opacity-90 transition"
            >
              Registrarse
            </Link>

            {/* Toggle de tema */}
            <div className="ml-1 hidden sm:block">
              <ThemeToggleSwitch />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
