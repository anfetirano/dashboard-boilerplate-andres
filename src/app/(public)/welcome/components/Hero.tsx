"use client";

import Link from "next/link";
import Image from "next/image";
import ModalVideo from "./ModalVideo";

export default function Hero() {
  return (
    <section className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pt-32 pb-16 md:pt-40 md:pb-20 text-center flex flex-col items-center">
          {/* Logo */}
          <div className="mb-6">
            <Image
              src="/assets/logos/main.svg"
              alt="Logo OÍDO"
              width={100}
              height={100}
              className="mx-auto"
            />
          </div>

          {/* Título */}
          <h1 className="text-4xl md:text-5xl font-extrabold mb-10">
            Tu jornada laboral, organizada.
          </h1>

          {/* Video modal */}
          <div className="mb-8">
            <ModalVideo
              thumb="/images/cover/hero-video.jpg"
              thumbWidth={768}
              thumbHeight={432}
              thumbAlt="Video explicativo de OÍDO"
              video="/videos/demo-oido.mp4"
              videoWidth={1920}
              videoHeight={1080}
            />
          </div>

          {/* Descripción */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            OÍDO es tu plataforma personal para registrar turnos, controlar pagos y organizar tu día en la hostelería.
          </p>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/auth/sign-in"
              className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
            >
              Acceder al sistema
            </Link>
            <a
              href="#features"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900 transition"
            >
              Ver funciones
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
