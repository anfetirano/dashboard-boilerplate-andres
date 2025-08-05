// middleware.ts
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Evita aplicar middleware a rutas internas de Next.js y archivos estáticos
    "/((?!_next|.*\\..*|welcome/auth/sign-in(.*)|welcome/auth/sign-up(.*)).*)",
  ],
};
