"use client";

import Navbar from "./components/Navbar";

export default function WelcomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {children}
      </main>
    </>
  );
}
