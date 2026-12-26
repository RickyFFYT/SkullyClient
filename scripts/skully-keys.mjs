#!/usr/bin/env node
// Skully license key admin helper.
// Reads CONVEX_SITE_URL and LICENSE_ADMIN_SECRET from the environment, or from
// website/.env.admin (KEY=VALUE lines, not committed).
//
// Usage:
//   node scripts/skully-keys.mjs create day 1 [hwid] [note]
//   node scripts/skully-keys.mjs create-test
//   node scripts/skully-keys.mjs list [limit]
//   node scripts/skully-keys.mjs revoke SKLY-XXXXX-XXXXX-XXXXX
//   node scripts/skully-keys.mjs validate SKLY-XXXXX-XXXXX-XXXXX [hwid]
//   node scripts/skully-keys.mjs setup-secret [secret]

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const websiteDir = path.resolve(here, "..");
const envFile = path.join(websiteDir, ".env.admin");

class CliError extends Error {
  constructor(message, code = 1) {
    super(message);
    this.code = code;
  }
}

function loadEnvFile() {
  const out = {};
  if (!fs.existsSync(envFile)) return out;
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    out[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  return out;
}

const fileEnv = loadEnvFile();
const SITE_URL = (process.env.CONVEX_SITE_URL || fileEnv.CONVEX_SITE_URL || "").replace(/\/+$/, "");
const ADMIN_SECRET = process.env.LICENSE_ADMIN_SECRET || fileEnv.LICENSE_ADMIN_SECRET || "";

function usage() {
  console.log(`Skully license key helper

Environment (or website/.env.admin):
  CONVEX_SITE_URL       e.g. https://brave-hippopotamus-363.convex.site
  LICENSE_ADMIN_SECRET  admin secret set on the Convex deployment

Commands:
  create <day|week|month> [count] [boundHwid] [note]
  create-test                       create one 1-day key for testing
  list [limit]                      list keys
  revoke <key>                      revoke a key
  validate <key> [hwid]             call the public validate endpoint
  setup-secret [secret]             write .env.admin (generates a secret if omitted)
`);
}

function requireConfig(needSecret = true) {
  if (!SITE_URL) {
    throw new CliError("Missing CONVEX_SITE_URL. Add it to website/.env.admin or the environment.");
  }
  if (needSecret && !ADMIN_SECRET) {
    throw new CliError("Missing LICENSE_ADMIN_SECRET. Add it to website/.env.admin or the environment.");
  }
}

async function call(method, route, body, admin = false) {
  requireConfig(admin);
  const headers = { ...(body ? { "content-type": "application/json" } : {}) };
  if (admin) headers["x-admin-secret"] = ADMIN_SECRET;
  let res;
  try {
    res = await fetch(SITE_URL + route, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new CliError(`Request failed: ${err instanceof Error ? err.message : String(err)}`);
  }
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new CliError(`HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  if (!res.ok && !data.ok && data.valid === undefined) {
    throw new CliError(`HTTP ${res.status}: ${data.error || data.message || text.slice(0, 300)}`);
  }
  return data;
}

function fmtDate(ms) {
  if (!ms) return "-";
  return new Date(ms).toLocaleString();
}

async function main() {
  const [cmd = "help", ...args] = process.argv.slice(2);

  if (cmd === "setup-secret") {
    const secret = args[0] || crypto.randomBytes(24).toString("hex");
    let current = "";
    if (fs.existsSync(envFile)) current = fs.readFileSync(envFile, "utf8");
    const lines = current.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("LICENSE_ADMIN_SECRET="));
    lines.push(`LICENSE_ADMIN_SECRET=${secret}`);
    if (!lines.some((l) => l.startsWith("CONVEX_SITE_URL="))) {
      lines.push(`CONVEX_SITE_URL=${SITE_URL || "https://brave-hippopotamus-363.convex.site"}`);
    }
    fs.writeFileSync(envFile, lines.join("\n") + "\n");
    console.log("Wrote website/.env.admin");
    console.log("LICENSE_ADMIN_SECRET=" + secret);
    console.log("Now set it on Convex:  cd website && npx convex env set LICENSE_ADMIN_SECRET <secret>");
    return;
  }

  if (cmd === "create") {
    const tier = args[0] || "day";
    const count = Number(args[1] || 1);
    const boundHwid = args[2];
    const note = args[3];
    const data = await call("POST", "/admin/create", { tier, count, boundHwid, note }, true);
    for (const k of data.created || []) {
      console.log(`${k.key}  tier=${k.tier}  expires=${k.expiresAt ? fmtDate(k.expiresAt) : "never"}${k.boundHwid ? "  hwid=" + k.boundHwid : ""}${k.note ? "  note=" + k.note : ""}`);
    }
    return;
  }

  if (cmd === "create-test") {
    const data = await call("POST", "/admin/create", { tier: "day", count: 1, note: "test key" }, true);
    const k = data.created?.[0];
    if (!k) throw new CliError("No key returned");
    console.log(k.key);
    console.error(`Test key created (1 day, expires ${fmtDate(k.expiresAt)})`);
    return;
  }

  if (cmd === "list") {
    const limit = Number(args[0] || 100);
    const data = await call("POST", "/admin/list", { limit }, true);
    if (!data.keys?.length) {
      console.log("No keys yet.");
      return;
    }
    for (const k of data.keys) {
      console.log(
        `${k.key}  ${k.tier.padEnd(8)}  ${String(k.status).padEnd(7)}  ${k.remainingText.padEnd(12)}  used=${k.usedAt ? fmtDate(k.usedAt) : "-"}  hwid=${k.boundHwid || "-"}${k.note ? "  note=" + k.note : ""}`
      );
    }
    return;
  }

  if (cmd === "revoke") {
    const key = args[0];
    if (!key) {
      usage();
      process.exitCode = 1;
      return;
    }
    const data = await call("POST", "/admin/revoke", { key }, true);
    console.log(`Revoked ${data.key}`);
    return;
  }

  if (cmd === "validate") {
    const key = args[0];
    if (!key) {
      usage();
      process.exitCode = 1;
      return;
    }
    const hwid = args[1] || "TEST-HWID-0001";
    const data = await call("POST", "/validate", { key, hwid }, false);
    console.log(JSON.stringify(data, null, 2));
    if (!data.ok) process.exitCode = 2;
    return;
  }

  usage();
}

main().catch((err) => {
  if (err instanceof CliError) {
    console.error(err.message);
    process.exitCode = err.code;
  } else {
    console.error(err instanceof Error ? err.stack || err.message : String(err));
    process.exitCode = 1;
  }
});
