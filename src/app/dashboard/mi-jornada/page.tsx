// src/app/dashboard/mi-jornada/page.tsx
"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useAuth, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MiJornadaPage() {
  const { isSignedIn } = useAuth();

  // 🔒 Pausa la query si no hay sesión (evita “No autenticado” al hacer logout)
  const jornadas =
    useQuery(api.modules.jornadas.getJornadas, isSignedIn ? {} : undefined) ??
    [];

  const addJornada = useMutation(api.modules.jornadas.addJornada);

  // Estado del pequeño formulario de prueba
  const [dia, setDia] = useState("");
  const [hora, setHora] = useState("");

  const onAdd = async () => {
    if (!isSignedIn) return;
    if (!dia.trim() || !hora.trim()) return;
    try {
      await addJornada({ dia: dia.trim(), hora: hora.trim() });
      setDia("");
      setHora("");
    } catch (err) {
      console.error("No se pudo guardar la jornada:", err);
    }
  };

  return (
    <section className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Mi jornada</CardTitle>
        </CardHeader>

        <CardContent>
          <SignedOut>
            <div className="text-sm text-muted-foreground">
              Debes iniciar sesión para ver y agregar tus jornadas.
            </div>
            <div className="mt-3">
              <SignInButton>
                <Button>Iniciar sesión</Button>
              </SignInButton>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="grid gap-6 md:grid-cols-3">
              {/* Tabla (2/3) */}
              <div className="md:col-span-2">
                <Table>
                  <TableCaption>
                    Cada usuario ve solo sus jornadas.
                  </TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50%]">Día</TableHead>
                      <TableHead className="w-[50%]">Hora</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jornadas.map((j) => (
                      <TableRow key={j._id}>
                        <TableCell className="font-medium">{j.dia}</TableCell>
                        <TableCell>{j.hora}</TableCell>
                      </TableRow>
                    ))}

                    {jornadas.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={2} className="text-muted-foreground">
                          No hay jornadas todavía. Añade una a la derecha.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Panel “Agregar” (1/3) */}
              <div className="rounded-lg border p-4">
                <h3 className="mb-2 text-sm font-medium">Agregar</h3>
                <div className="flex flex-col gap-2">
                  <Input
                    placeholder="Ej: Lunes o 2025-08-15"
                    value={dia}
                    onChange={(e) => setDia(e.target.value)}
                  />
                  <Input
                    placeholder="Ej: 08:00 - 16:00"
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                  />
                  <Button className="w-full" onClick={onAdd}>
                    Agregar
                  </Button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Prueba inicial de jornadas. Luego diseñamos el flujo real.
                </p>
              </div>
            </div>
          </SignedIn>
        </CardContent>
      </Card>
    </section>
  );
}
