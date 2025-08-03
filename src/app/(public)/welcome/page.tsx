"use client";

import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function WelcomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
        <Hero />
      </main>
    </>
  );
}
