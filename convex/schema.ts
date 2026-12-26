import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  licenseKeys: defineTable({
    key: v.string(),
    tier: v.union(
      v.literal("day"),
      v.literal("week"),
      v.literal("month")
    ),
    createdAt: v.number(),
    expiresAt: v.number(),
    boundHwid: v.optional(v.string()),
    revoked: v.boolean(),
    usedAt: v.optional(v.number()),
    note: v.optional(v.string()),
    lastValidatedAt: v.optional(v.number()),
  })
    .index("by_key", ["key"])
    .index("by_createdAt", ["createdAt"]),
});
