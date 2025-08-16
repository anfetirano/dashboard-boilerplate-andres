import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  jornadas: defineTable({
    userId: v.string(),
    dia: v.string(),
    hora: v.string(),
  }).index("by_userId", ["userId"]),
});
