import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Definir las rutas públicas
const isPublicRoute = createRouteMatcher([
  "/",            // home decide redirección
  "/welcome(.*)", // welcome y subrutas
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  if (!isPublicRoute(req) && !userId) {
    // No está autenticado y la ruta no es pública
    return NextResponse.redirect(new URL("/welcome", req.url));
  }
  // Si está autenticado o es pública, continua
  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
