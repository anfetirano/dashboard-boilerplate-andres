import Signin from "@/components/Auth/Signin";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignIn() {
  return (
    <>
      {/* Encabezado superior: Título + Toggle + Breadcrumb */}
      <div className="flex items-center justify-between mb-4 px-4">
        {/* Título */}
        <h1 className="text-2xl font-semibold text-white dark:text-white">
          Sign In
        </h1>

        {/* Toggle + Breadcrumb alineados */}
        <div className="flex items-center gap-4 mb-4 mt-4">
          {/* Toggle de tema */}
          <ThemeToggleSwitch />

          {/* Breadcrumb con Link a Dashboard */}
          <div className="text-sm text-gray-400 dark:text-gray-400">
            <Link
              href="/dashboard"
              className="hover:text-primary underline transition-all duration-150"
            >
              Dashboard
            </Link>{" "}
            / <span className="text-primary">Sign In</span>
          </div>
        </div>
      </div>

      {/* Contenedor principal */}
      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card overflow-hidden">
        <div className="flex flex-wrap items-center">
          {/* Formulario izquierdo */}
          <div className="w-full xl:w-1/2">
            <div className="w-full p-4 sm:p-12.5 xl:p-15">
              <Signin />
            </div>
          </div>

          {/* Parte visual derecha */}
          <div className="hidden xl:block xl:w-1/2 p-7.5">
            <div className="custom-gradient-1 rounded-2xl px-12.5 pt-12.5 overflow-hidden dark:!bg-dark-2 dark:bg-none">
              <Link href="/" className="mb-10 inline-block">
                <Image
                  src="/images/logo/logo.svg"
                  alt="Logo claro"
                  width={176}
                  height={32}
                  className="hidden dark:block"
                />
                <Image
                  src="/images/logo/logo-dark.svg"
                  alt="Logo oscuro"
                  width={176}
                  height={32}
                  className="dark:hidden"
                />
              </Link>

              <p className="mb-3 text-xl font-medium text-dark dark:text-white">
                Sign in to your account
              </p>

              <h1 className="mb-4 text-2xl font-bold text-dark dark:text-white sm:text-heading-3">
                Welcome Back!
              </h1>

              <p className="w-full max-w-[375px] font-medium text-dark-4 dark:text-dark-6">
                Please sign in to your account by completing the necessary
                fields below
              </p>

              <div className="mt-31">
                <Image
                  src="/images/grids/grid-02.svg"
                  alt="Decorative grid"
                  width={405}
                  height={325}
                  className="mx-auto dark:opacity-30"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
