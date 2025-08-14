// src/app/(public)/welcome/components/Navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="w-full py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/favicon.ico" alt="OÍDO" width={24} height={24} />
          <span className="font-medium">OÍDO</span>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/welcome/auth/sign-in"
            className="rounded border px-3 py-1.5 text-sm"
          >
            Acceder
          </Link>
          <Link
            href="/welcome/auth/sign-up"
            className="rounded bg-black px-3 py-1.5 text-sm text-white"
          >
            Registrarse
          </Link>
        </nav>
      </div>
    </header>
  );
}
