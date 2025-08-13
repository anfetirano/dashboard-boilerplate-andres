// src/components/PublicHeader.tsx
"use client";

import Link from "next/link";

export default function PublicHeader() {
  return (
    <header className="w-full py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-medium">
          OÍDO
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/welcome/auth/sign-in" className="rounded border px-3 py-1.5 text-sm">
            Acceder
          </Link>
          <Link href="/welcome/auth/sign-up" className="rounded bg-black px-3 py-1.5 text-sm text-white">
            Registrarse
          </Link>
        </nav>
      </div>
    </header>
  );
}
