# Manual de Datos OÍDO — Convex + Clerk + Next.js

> **Propósito:** dejar un estándar único para crear y mantener módulos de datos en OÍDO (worker-first).  
> **Pilas usadas:** Next.js (App Router) + Clerk (auth) + Convex (DB en tiempo real).

- Dueño de la info = **el trabajador** (no la empresa).
- Todos los registros se guardan con **`userId`** y se consultan por **índices**.
- Las **queries** no rompen la UI si no hay sesión; las **mutaciones** sí requieren sesión.

---

## 0) Estructura de carpetas



convex/
auth.config.ts # Proveedor OIDC (Clerk) para Convex
schema.ts # Tablas e índices
modules/
jornadas.ts # Backend del módulo “Mi Jornada”

src/
app/
layout.tsx # Providers: Clerk + Convex
dashboard/
layout.tsx # Área privada (sidebar, header)
mi-jornada/
page.tsx # UI cliente (useQuery/useMutation)
middleware.ts # Protege /dashboard(.*)


---

## 1) Variables de entorno (DEV)

**`.env.local` (Next.js):**
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/welcome/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/welcome/auth/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard

NEXT_PUBLIC_CONVEX_URL=https://<tu-deploy>.convex.cloud
CONVEX_DEPLOYMENT=dev:<slug>

# opcional si lo lees por env en convex/auth.config.ts
CLERK_JWT_ISSUER_DOMAIN=https://<instancia>.clerk.accounts.dev


Convex (Dashboard → tu deployment → Environment Variables):

CLERK_JWT_ISSUER_DOMAIN = https://<instancia>.clerk.accounts.dev


Clerk (JWT template):

Crear template llamado convex con claim raíz:

{ "aud": "convex" }


Issuer: https://<instancia>.clerk.accounts.dev (algoritmo RS256).

2) Providers (Front y Convex)

src/app/layout.tsx (resumen):

import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "@/app/ConvexClientProvider";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <ConvexClientProvider>
        <html lang="es"><body>{children}</body></html>
      </ConvexClientProvider>
    </ClerkProvider>
  );
}


src/app/ConvexClientProvider.tsx:

"use client";
import { ReactNode } from "react";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { useAuth } from "@clerk/nextjs";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      {children}
    </ConvexProviderWithClerk>
  );
}


convex/auth.config.ts:

export default {
  providers: [
    {
      domain: "https://<instancia>.clerk.accounts.dev",
      applicationID: "convex", // nombre del JWT template en Clerk
    },
  ],
};

3) Middleware (área privada)

src/middleware.ts

import { clerkMiddleware } from "@clerk/nextjs/server";
export default clerkMiddleware();
export const config = { matcher: ["/dashboard(.*)"] };

4) Patrón de tablas (Convex)

convex/schema.ts

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  jornadas: defineTable({
    userId: v.string(),
    dia: v.string(),
    hora: v.string(),
  }).index("by_userId", ["userId"]),
});


Reglas:

Siempre índice por userId.

Agrega índices por los filtros más usados (fecha, estado, etc.).

5) Patrón de backend por módulo

convex/modules/jornadas.ts

import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getJornadas = query(async ({ db, auth }) => {
  const identity = await auth.getUserIdentity();
  if (!identity) return []; // nunca romper la UI si no hay sesión
  return db
    .query("jornadas")
    .withIndex("by_userId", (q) => q.eq("userId", identity.subject))
    .collect();
});

export const addJornada = mutation({
  args: { dia: v.string(), hora: v.string() },
  handler: async ({ db, auth }, { dia, hora }) => {
    const identity = await auth.getUserIdentity();
    if (!identity) throw new Error("No autenticado");
    return db.insert("jornadas", { userId: identity.subject, dia, hora });
  },
});


Reglas:

Query sin sesión → [].

Mutación sin sesión → throw.

Validar entradas con convex/values.

6) Patrón de UI (cliente)

Pausar queries si no hay sesión: useQuery(fn, isSignedIn ? {} : undefined).

UI con <SignedIn/> y <SignedOut/>.

try/catch en mutaciones.

Ejemplo (Mi Jornada — extracto):

"use client";
import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useAuth, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";

export default function MiJornadaPage() {
  const { isSignedIn } = useAuth();
  const jornadas = useQuery(api.modules.jornadas.getJornadas, isSignedIn ? {} : undefined) ?? [];
  const addJornada = useMutation(api.modules.jornadas.addJornada);

  const [dia, setDia] = useState("");
  const [hora, setHora] = useState("");

  const onAdd = async () => {
    if (!isSignedIn || !dia.trim() || !hora.trim()) return;
    try {
      await addJornada({ dia: dia.trim(), hora: hora.trim() });
      setDia(""); setHora("");
    } catch (e) { console.error(e); }
  };

  return (
    <div>
      <SignedOut><SignInButton>Iniciar sesión</SignInButton></SignedOut>
      <SignedIn>
        {/* Tabla + formulario (shadcn UI) */}
      </SignedIn>
    </div>
  );
}

7) Flujo para crear un nuevo módulo

Modelo: define campos e índices → convex/schema.ts.

Backend: crea convex/modules/<mod>.ts (queries + mutaciones).

Sincroniza Convex: npx convex dev (que quede “Convex functions ready!”).

UI: crea src/app/dashboard/<mod>/page.tsx (cliente).

Conecta con useQuery/useMutation desde convex/_generated/api.

Añade la ruta al sidebar si aplica.

Prueba con 2 cuentas Clerk (aislamiento por userId).

Commit → PR → Merge.

Esqueleto de módulo nuevo (plantilla):

// convex/modules/<nombre>.ts
import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const list = query(async ({ db, auth }) => {
  const idt = await auth.getUserIdentity();
  if (!idt) return [];
  return db.query("<tabla>").withIndex("by_userId", q => q.eq("userId", idt.subject)).collect();
});

export const create = mutation({
  args: { /* ... */ },
  handler: async ({ db, auth }, args) => {
    const idt = await auth.getUserIdentity();
    if (!idt) throw new Error("No autenticado");
    return db.insert("<tabla>", { userId: idt.subject, ...args });
  },
});

8) Rendimiento y escala

Consultas siempre con índices (withIndex).

Paginación en listas grandes (.take(n) y cursores).

Evitar full-scan y “N+1”.

Convex y Clerk escalan; revisar límites del plan y habilitar observabilidad (Sentry, logs).

9) Checklist de Producción

Instancias Production separadas en Clerk y Convex.

Copiar keys de prod a Vercel (env vars).

Convex: crear Production deployment y setear CLERK_JWT_ISSUER_DOMAIN.

Clerk (prod): template convex con { "aud": "convex" }.

Middleware activado para /dashboard(.*).

QA con 2 cuentas: lectura/escritura aislada por usuario.

Monitoreo y alertas.

10) Troubleshooting

Publishable key inválida

Clave duplicada o enmascarada en .env.local. Deja 1 línea real. Reinicia npm run dev.

auth() middleware not detected

src/middleware.ts no matchea la ruta. Usa matcher: ["/dashboard(.*)"].

No auth provider found matching the token

Falta template convex en Clerk o falta claim { "aud": "convex" }.

auth.config.ts sin issuer correcto.

No autenticado al cerrar sesión

Pausa queries: useQuery(fn, isSignedIn ? {} : undefined).

En queries del servidor, devolver [] si no hay identidad.

Cannot find module 'convex/schema'

Usar import { defineSchema } from "convex/server" (no convex/schema).

11) Decisiones de diseño (resumen)

Worker-first: todo ligado a userId.

Seguridad en servidor (no confiar en el cliente).

Tiempo real vía Convex (sin recargas).

Convención:

Tablas en schema.ts, índices by_*.

Backend por módulo en convex/modules/<mod>.ts.

UI React cliente con useQuery/useMutation y Clerk.

12) Roadmap técnico (sugerido)

Editar/borrar en Mi Jornada + paginación.

Normalizar hora/fecha + TZ.

Auditoría simple (quién/qué/cuándo).

Seeds/fixtures por entorno.

Sentry + logs de Convex en prod.

Autor: Equipo OÍDO
Lema: “Vuelve a los fogones, del resto me ocupo yo.” 🔥


---

¿Quieres que también te prepare un **archivo plantilla vacío para nuevos módulos** (ej