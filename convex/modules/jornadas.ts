// convex/modules/jornadas.ts
import { query, mutation } from "../_generated/server";
import { v } from "convex/values";

export const getJornadas = query(async ({ db, auth }) => {
  const identity = await auth.getUserIdentity();
  if (!identity) {
    // Si no hay sesión, devolvemos una lista vacía y evitamos romper la UI
    return [];
  }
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
    return db.insert("jornadas", {
      userId: identity.subject,
      dia,
      hora,
    });
  },
});
