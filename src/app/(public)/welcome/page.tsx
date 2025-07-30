"use client";

import Hero from "./components/Hero";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export default function WelcomePage() {
  return (
    <>
      <div className="absolute right-4 top-4 z-50">
        <ThemeToggleSwitch />
      </div>

      <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
        <Hero />
      </main>
    </>
  );
}
