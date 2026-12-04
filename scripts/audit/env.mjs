// Shared by the audit scripts: reads .env.local from the repository root and
// offers two tiny REST helpers. Deliberately no @supabase/supabase-js here: its
// client needs a WebSocket implementation that Node 20 does not ship, and these
// scripts only ever send plain HTTP requests.
//
// Nothing in this folder prints a key, an email address, an IP address or the
// content of a private row. Counts and yes/no answers only.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

/** @returns {Record<string, string>} */
export function loadEnv() {
  const file = path.join(repoRoot, ".env.local");
  if (!fs.existsSync(file)) {
    console.error("Missing .env.local in the repository root: the audit needs NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.");
    process.exit(2);
  }
  /** @type {Record<string, string>} */
  const env = {};
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    if (!line.includes("=") || line.trimStart().startsWith("#")) continue;
    const i = line.indexOf("=");
    env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  for (const key of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"]) {
    if (!env[key]) {
      console.error(`Missing ${key} in .env.local.`);
      process.exit(2);
    }
  }
  return env;
}

/** @param {string} key */
const headers = (key) => ({ apikey: key, Authorization: `Bearer ${key}` });

/**
 * A request to the project with the given key. Returns status, headers and the parsed body.
 * @param {Record<string, string>} env
 * @param {string} key
 * @param {string} pathAndQuery
 * @param {RequestInit} [init]
 * @returns {Promise<{ status: number, headers: Headers, body: any }>}
 */
export async function call(env, key, pathAndQuery, init = {}) {
  const response = await fetch(env.NEXT_PUBLIC_SUPABASE_URL + pathAndQuery, {
    ...init,
    headers: { ...headers(key), ...(init.headers ?? {}) },
    signal: AbortSignal.timeout(20_000),
  });
  const text = await response.text();
  /** @type {any} */
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text.slice(0, 200);
  }
  return { status: response.status, headers: response.headers, body };
}

/**
 * How many rows of a table the given key can see. `filter` is a PostgREST
 * filter such as "&status=eq.pending". Returns { status, count } where count is
 * null when the table does not exist or the request failed.
 * @param {Record<string, string>} env
 * @param {string} key
 * @param {string} table
 * @param {string} [filter]
 * @returns {Promise<{ status: number, count: number | null }>}
 */
export async function countRows(env, key, table, filter = "") {
  const response = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${table}?select=*${filter}`, {
    method: "HEAD",
    headers: { ...headers(key), Prefer: "count=exact", Range: "0-0" },
    signal: AbortSignal.timeout(20_000),
  });
  const range = response.headers.get("content-range");
  const total = range ? range.split("/")[1] : null;
  return { status: response.status, count: total === null || total === "*" ? (response.ok ? 0 : null) : Number(total) };
}

/**
 * Every row of a public table, read in pages of 1,000 (PostgREST's cap).
 * @param {Record<string, string>} env
 * @param {string} key
 * @param {string} table
 * @param {string} select
 * @returns {Promise<Record<string, unknown>[]>}
 */
export async function readAll(env, key, table, select) {
  /** @type {Record<string, unknown>[]} */
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const response = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${table}?select=${select}&order=id`, {
      headers: { ...headers(key), Range: `${from}-${from + 999}` },
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`${table}: HTTP ${response.status}`);
    const page = await response.json();
    rows.push(...page);
    if (page.length < 1000) break;
  }
  return rows;
}
