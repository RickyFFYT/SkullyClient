import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const KEY_PREFIX = "SKLY";
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 chars, no 0/O/1/I
const DAY_MS = 24 * 60 * 60 * 1000;
const TIER_MS: Record<string, number> = {
  day: DAY_MS,
  week: 7 * DAY_MS,
  month: 30 * DAY_MS,
};

const tierValidator = v.union(
  v.literal("day"),
  v.literal("week"),
  v.literal("month")
);

export function normalizeKey(raw: string): string | null {
  const compact = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (compact.length !== 19 || !compact.startsWith(KEY_PREFIX)) return null;
  return `${compact.slice(0, 4)}-${compact.slice(4, 9)}-${compact.slice(9, 14)}-${compact.slice(14, 19)}`;
}

function randomKey(): string {
  const bytes = new Uint8Array(15);
  crypto.getRandomValues(bytes);
  let chars = "";
  for (let i = 0; i < bytes.length; i++) {
    chars += KEY_ALPHABET[bytes[i] % KEY_ALPHABET.length];
  }
  return `${KEY_PREFIX}-${chars.slice(0, 5)}-${chars.slice(5, 10)}-${chars.slice(10, 15)}`;
}

function constantTimeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function requireAdmin(secret: string | undefined): void {
  const expected = process.env.LICENSE_ADMIN_SECRET;
  if (!expected || expected.length < 16) {
    throw new Error(
      "LICENSE_ADMIN_SECRET is not configured on this deployment. Set it with: npx convex env set LICENSE_ADMIN_SECRET <secret>"
    );
  }
  if (!secret || !constantTimeEqual(secret, expected)) {
    throw new Error("Invalid admin secret.");
  }
}

export function formatRemaining(ms: number): string {
  if (ms <= 0) return "0m left";
  const totalMinutes = Math.floor(ms / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days}d ${hours}h left`;
  if (hours > 0) return `${hours}h ${minutes}m left`;
  return `${Math.max(1, minutes)}m left`;
}

function failResult(reason: string, message: string, tier = "", expiresAt: number | null = null) {
  return {
    ok: false,
    valid: false,
    reason,
    message,
    tier,
    expiresAt,
    remainingMs: 0,
    bound: false,
  };
}

/* Public validation entry point. Called by the cheat panel through POST /validate
 * and available as api.license.validateKey. Binds the key to the first HWID. */
export const validateKey = mutation({
  args: {
    key: v.string(),
    hwid: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const key = normalizeKey(args.key);
    if (!key) {
      return failResult(
        "invalid",
        "Invalid key format. Keys look like SKLY-XXXXX-XXXXX-XXXXX."
      );
    }
    const row = await ctx.db
      .query("licenseKeys")
      .withIndex("by_key", (q) => q.eq("key", key))
      .unique();
    if (!row) {
      return failResult("invalid", "Key not found.");
    }
    if (row.revoked) {
      return failResult("revoked", "This key was revoked.", row.tier, row.expiresAt);
    }
    if (now >= row.expiresAt) {
      return failResult("expired", "This key has expired.", row.tier, row.expiresAt);
    }
    const hwid = (args.hwid ?? "").trim();
    if (row.boundHwid && row.boundHwid !== hwid) {
      return failResult(
        "hwid_mismatch",
        "This key is bound to a different PC.",
        row.tier,
        row.expiresAt
      );
    }
    let bound = true;
    const patch: {
      lastValidatedAt: number;
      usedAt?: number;
      boundHwid?: string;
    } = { lastValidatedAt: now };
    if (row.usedAt === undefined) patch.usedAt = now;
    if (!row.boundHwid) {
      if (hwid.length >= 8) patch.boundHwid = hwid;
      else bound = false;
    }
    await ctx.db.patch(row._id, patch);

    const remainingMs = Math.max(0, row.expiresAt - now);
    const message = `License valid. ${formatRemaining(remainingMs)}.`;
    return {
      ok: true,
      valid: true,
      reason: "ok",
      message,
      tier: row.tier,
      expiresAt: row.expiresAt,
      remainingMs,
      bound,
    };
  },
});

/* Admin: create one or more keys. Requires LICENSE_ADMIN_SECRET. */
export const createKey = mutation({
  args: {
    adminSecret: v.string(),
    tier: tierValidator,
    count: v.optional(v.number()),
    boundHwid: v.optional(v.string()),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    requireAdmin(args.adminSecret);
    const count = Math.min(Math.max(Math.floor(args.count ?? 1), 1), 50);
    const now = Date.now();
    const expiresAt = now + TIER_MS[args.tier];
    const boundHwid = args.boundHwid?.trim() || undefined;
    const note = args.note?.trim() || undefined;
    const created: Array<{
      id: string;
      key: string;
      tier: string;
      createdAt: number;
      expiresAt: number | null;
      boundHwid?: string;
      note?: string;
    }> = [];
    for (let i = 0; i < count; i++) {
      let key = "";
      for (let attempt = 0; attempt < 8; attempt++) {
        const candidate = randomKey();
        const existing = await ctx.db
          .query("licenseKeys")
          .withIndex("by_key", (q) => q.eq("key", candidate))
          .unique();
        if (!existing) {
          key = candidate;
          break;
        }
      }
      if (!key) throw new Error("Could not generate a unique key. Try again.");
      const id = await ctx.db.insert("licenseKeys", {
        key,
        tier: args.tier,
        createdAt: now,
        expiresAt,
        boundHwid,
        revoked: false,
        note,
      });
      created.push({
        id,
        key,
        tier: args.tier,
        createdAt: now,
        expiresAt,
        boundHwid,
        note,
      });
    }
    return { ok: true, created };
  },
});

/* Admin: revoke a key by its string. */
export const revokeKey = mutation({
  args: {
    adminSecret: v.string(),
    key: v.string(),
  },
  handler: async (ctx, args) => {
    requireAdmin(args.adminSecret);
    const key = normalizeKey(args.key);
    if (!key) throw new Error("Invalid key format.");
    const row = await ctx.db
      .query("licenseKeys")
      .withIndex("by_key", (q) => q.eq("key", key))
      .unique();
    if (!row) throw new Error("Key not found.");
    await ctx.db.patch(row._id, { revoked: true });
    return { ok: true, key, revoked: true };
  },
});

/* Admin: list keys, newest first, with a computed status. */
export const listKeys = query({
  args: {
    adminSecret: v.string(),
    includeRevoked: v.optional(v.boolean()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    requireAdmin(args.adminSecret);
    const limit = Math.min(Math.max(Math.floor(args.limit ?? 100), 1), 200);
    const rows = await ctx.db
      .query("licenseKeys")
      .withIndex("by_createdAt")
      .order("desc")
      .take(limit);
    const now = Date.now();
    const items = rows
      .filter((r) => args.includeRevoked === false ? !r.revoked : true)
      .map((r) => {
        const expired = now >= r.expiresAt;
        const remainingMs = Math.max(0, r.expiresAt - now);
        return {
          id: r._id,
          key: r.key,
          tier: r.tier,
          createdAt: r.createdAt,
          expiresAt: r.expiresAt,
          boundHwid: r.boundHwid ?? null,
          revoked: r.revoked,
          usedAt: r.usedAt ?? null,
          lastValidatedAt: r.lastValidatedAt ?? null,
          note: r.note ?? null,
          expired,
          status: r.revoked ? "revoked" : expired ? "expired" : "active",
          remainingMs,
          remainingText: formatRemaining(remainingMs),
        };
      });
    return { ok: true, count: items.length, keys: items };
  },
});
