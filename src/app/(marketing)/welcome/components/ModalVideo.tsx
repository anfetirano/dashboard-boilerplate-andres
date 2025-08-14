"use client";

import { useState, useRef } from "react";
import { Dialog } from "@headlessui/react";
import Image from "next/image";

// Props que recibe el componente
interface ModalVideoProps {
  thumb: string; // ✅ ahora es string, no StaticImageData
  thumbWidth: number;
  thumbHeight: number;
  thumbAlt: string;
  video: string;
  videoWidth: number;
  videoHeight: number;
}

export default function ModalVideo({
  thumb,
  thumbWidth,
  thumbHeight,
  thumbAlt,
  video,
  videoWidth,
  videoHeight,
}: ModalVideoProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative">
      {/* Miniatura como botón */}
      <button
        onClick={() => setModalOpen(true)}
        className="group relative flex items-center justify-center rounded-2xl focus:outline-none"
        aria-label="Ver video demo"
      >
        <figure className="relative overflow-hidden rounded-2xl shadow-lg">
          <Image
            src={thumb}
            width={thumbWidth}
            height={thumbHeight}
            alt={thumbAlt}
            className="opacity-60 grayscale group-hover:opacity-100 transition"
          />
        </figure>

        {/* Ícono de reproducción */}
        <span className="absolute bg-black/70 p-3 rounded-full group-hover:scale-110 transition-transform">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>

      {/* Modal de video */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)}>
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4">
          <Dialog.Panel className="relative w-full max-w-5xl rounded-xl overflow-hidden bg-black shadow-2xl">
            <video
              ref={videoRef}
              width={videoWidth}
              height={videoHeight}
              controls
              autoPlay
              loop
              className="w-full h-auto"
            >
              <source src={video} type="video/mp4" />
              Tu navegador no soporta el tag de video.
            </video>
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-2 right-2 text-white text-xl"
              aria-label="Cerrar"
            >
              ✕
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
