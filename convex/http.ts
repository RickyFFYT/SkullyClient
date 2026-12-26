import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

const CORS_HEADERS = {
  ...JSON_HEADERS,
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type",
};

function json(status: number, body: unknown, headers: Record<string, string> = JSON_HEADERS) {
  return new Response(JSON.stringify(body), { status, headers });
}

async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function adminSecretFrom(req: Request, body: Record<string, unknown>): string {
  const header = req.headers.get("x-admin-secret");
  if (header) return header;
  return typeof body.secret === "string" ? body.secret : "";
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

function adminErrorStatus(message: string): number {
  return /secret/i.test(message) ? 401 : 400;
}

/* POST /validate  { "key": "SKLY-...", "hwid": "..." } */
const validateHttp = httpAction(async (ctx, req) => {
  const body = await readJson(req);
  const key = typeof body.key === "string" ? body.key : "";
  const hwid = typeof body.hwid === "string" ? body.hwid : "";
  if (!key.trim()) {
    return json(
      400,
      {
        ok: false,
        valid: false,
        reason: "invalid",
        message: "Missing key.",
        tier: "",
        expiresAt: null,
        remainingMs: 0,
        bound: false,
      },
      CORS_HEADERS
    );
  }
  try {
    const result = await ctx.runMutation(api.license.validateKey, { key, hwid });
    return json(200, result, CORS_HEADERS);
  } catch (err) {
    return json(
      500,
      {
        ok: false,
        valid: false,
        reason: "server_error",
        message: "License server error. Try again.",
        detail: errorMessage(err),
      },
      CORS_HEADERS
    );
  }
});

/* POST /admin/create  header x-admin-secret
 * body { "tier": "day|week|month", "count": 1, "boundHwid": "...", "note": "..." } */
const adminCreateHttp = httpAction(async (ctx, req) => {
  const body = await readJson(req);
  const secret = adminSecretFrom(req, body);
  const tier = typeof body.tier === "string" ? body.tier : "day";
  if (!["day", "week", "month"].includes(tier)) {
    return json(400, {
      ok: false,
      error: "tier must be one of: day, week, month",
    });
  }
  const rawCount = typeof body.count === "number" ? body.count : Number(body.count ?? 1);
  const count = Number.isFinite(rawCount) ? Math.min(Math.max(Math.floor(rawCount), 1), 50) : 1;
  const boundHwid = typeof body.boundHwid === "string" ? body.boundHwid : undefined;
  const note = typeof body.note === "string" ? body.note : undefined;
  try {
    const result = await ctx.runMutation(api.license.createKey, {
      adminSecret: secret,
      tier: tier as "day" | "week" | "month",
      count,
      boundHwid,
      note,
    });
    return json(200, result);
  } catch (err) {
    const message = errorMessage(err);
    return json(adminErrorStatus(message), { ok: false, error: message });
  }
});

/* POST /admin/revoke  header x-admin-secret  body { "key": "SKLY-..." } */
const adminRevokeHttp = httpAction(async (ctx, req) => {
  const body = await readJson(req);
  const secret = adminSecretFrom(req, body);
  const key = typeof body.key === "string" ? body.key : "";
  if (!key.trim()) return json(400, { ok: false, error: "Missing key." });
  try {
    const result = await ctx.runMutation(api.license.revokeKey, {
      adminSecret: secret,
      key,
    });
    return json(200, result);
  } catch (err) {
    const message = errorMessage(err);
    return json(adminErrorStatus(message), { ok: false, error: message });
  }
});

/* POST /admin/list  header x-admin-secret  body { "includeRevoked": true, "limit": 100 }
 * GET /admin/list also works with header x-admin-secret. */
const adminListHttp = httpAction(async (ctx, req) => {
  const body = req.method === "POST" ? await readJson(req) : {};
  const secret = adminSecretFrom(req, body);
  const includeRevoked = body.includeRevoked !== false;
  const rawLimit = typeof body.limit === "number" ? body.limit : Number(body.limit ?? 100);
  const limit = Number.isFinite(rawLimit) ? rawLimit : 100;
  try {
    const result = await ctx.runQuery(api.license.listKeys, {
      adminSecret: secret,
      includeRevoked,
      limit,
    });
    return json(200, result);
  } catch (err) {
    const message = errorMessage(err);
    return json(adminErrorStatus(message), { ok: false, error: message });
  }
});

const healthHttp = httpAction(async () => {
  return json(200, { ok: true, service: "skully-keys", time: Date.now() }, CORS_HEADERS);
});

const preflightHttp = httpAction(async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
});

http.route({ path: "/health", method: "GET", handler: healthHttp });
http.route({ path: "/validate", method: "OPTIONS", handler: preflightHttp });
http.route({ path: "/validate", method: "POST", handler: validateHttp });
http.route({ path: "/admin/create", method: "POST", handler: adminCreateHttp });
http.route({ path: "/admin/revoke", method: "POST", handler: adminRevokeHttp });
http.route({ path: "/admin/list", method: "POST", handler: adminListHttp });
http.route({ path: "/admin/list", method: "GET", handler: adminListHttp });

export default http;
