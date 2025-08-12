import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Excluye _next, archivos con extensión y las páginas públicas de auth
    "/((?!_next|.*\\..*|welcome/auth/sign-in|welcome/auth/sign-in/.*|welcome/auth/sign-up|welcome/auth/sign-up/.*).*)",
  ],
};
