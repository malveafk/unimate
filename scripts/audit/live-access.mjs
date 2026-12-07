// What can a stranger do with the live database?
//
//   npm run audit:live
//
// The SQL files in this repository say what the database SHOULD allow. This
// script asks the database what it DOES allow, by comparing two answers to the
// same question: how many rows the public anon key can see (the key every
// visitor's browser holds), and how many rows really exist (service role).
// A private table where the two numbers match is a leak, whatever the SQL says.
//
// Read-only. The one request that reaches a function is built so that it cannot
// write (see "functions" below). Prints counts and yes/no answers only.
//
// Exit code 0 = nothing failed, 1 = at least one FAIL, 2 = could not run.

import fs from "node:fs";
import path from "node:path";
import { loadEnv, call, countRows, repoRoot } from "./env.mjs";

const env = loadEnv();
const ANON = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE = env.SUPABASE_SERVICE_ROLE_KEY;

const results = [];
const record = (verdict, check, detail) => results.push({ verdict, check, detail });

// ── 1. Tables no visitor should read ─────────────────────────────────────────
// Add a table here when a migration creates one that holds personal data.
const PRIVATE_TABLES = [
  "logs",
  "message_quota",
  "rate_limits",
  "applied_migrations",
  "profiles",
  "conversations",
  "messages",
  "housing_reports",
  "user_activity",
  // Holds no personal data, but the counts are shown to partners: nobody may
  // read or edit them from the browser.
  "partner_clicks",
];

for (const table of PRIVATE_TABLES) {
  const real = await countRows(env, SERVICE, table);
  const anon = await countRows(env, ANON, table);
  if (real.count === null) {
    record("INFO", `table ${table}`, "does not exist on the live database");
  } else if (anon.count !== null && anon.count > 0) {
    record("FAIL", `table ${table}`, `the anon key reads ${anon.count} of ${real.count} rows`);
  } else if (real.count === 0) {
    record("WARN", `table ${table}`, "empty, so protection cannot be told apart from 'no rows': re-run when it has data");
  } else {
    record("PASS", `table ${table}`, `${real.count} rows, none visible to the anon key`);
  }
}

// ── 2. Listings that must stay off the map ───────────────────────────────────
for (const [label, filter] of [
  ["pending review", "&status=eq.pending"],
  ["rejected", "&status=eq.rejected"],
  ["hidden by the owner", "&is_active=eq.false"],
]) {
  const real = await countRows(env, SERVICE, "housing_listings", filter);
  const anon = await countRows(env, ANON, "housing_listings", filter);
  if (real.count === null) record("INFO", `listings ${label}`, "could not be counted (column missing?)");
  else if ((anon.count ?? 0) > 0) record("FAIL", `listings ${label}`, `the anon key sees ${anon.count} of ${real.count}`);
  else if (real.count === 0) record("WARN", `listings ${label}`, "none exist right now, nothing to compare");
  else record("PASS", `listings ${label}`, `${real.count} exist, none visible to the anon key`);
}

// ── 3. Functions the public must not be able to call ─────────────────────────
// Where a function takes a number, that argument is sent as text that cannot be
// cast. Postgres checks the EXECUTE privilege when it sets the statement up,
// before it evaluates any argument, so:
//   42501 (permission denied)  the anon key may not call it          -> PASS
//   22P02 (invalid integer)    it got as far as the arguments: it may -> FAIL
//   22007 (invalid datetime)   the same, for a timestamp argument      -> FAIL
// In neither case does the function body run, so nothing is written.
//
// refund_message_quota only takes text, so that trick is not available. It is
// called with an identifier that exists in no row: if the anon key is refused
// the answer is 42501 as above; if it is not, the function runs an UPDATE that
// matches zero rows. Nothing changes either way.
for (const [name, args, style] of [
  ["consume_message_quota", { p_identifier: "audit-probe-no-write", p_max_messages: "not-a-number" }, "bad-number"],
  ["consume_rate_limit", { p_key: "audit-probe-no-write", p_max: "not-a-number", p_window_seconds: "not-a-number" }, "bad-number"],
  ["purge_technical_data", { p_log_days: "not-a-number", p_quota_days: "not-a-number" }, "bad-number"],
  ["refund_message_quota", { p_identifier: "audit-probe-matches-no-row" }, "no-op"],
  // Takes a timestamp: "not-a-timestamp" fails with 22007 once past the
  // privilege check, the same role 22P02 plays for the numbers above.
  ["partner_click_counts", { p_since: "not-a-timestamp" }, "bad-timestamp"],
]) {
  const response = await call(env, ANON, `/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  const code = response.body?.code;
  if (code === "42501") record("PASS", `function ${name}`, "the anon key is refused (permission denied)");
  else if (code === "PGRST202" || response.status === 404) record("INFO", `function ${name}`, "does not exist on the live database");
  else if (code === "22P02" || code === "22007" || (style === "no-op" && response.status >= 200 && response.status < 300)) record("FAIL", `function ${name}`, "callable with the anon key");
  else record("WARN", `function ${name}`, `unexpected answer (HTTP ${response.status}, code ${code ?? "none"}): check by hand`);
}

// ── 4. Storage ───────────────────────────────────────────────────────────────
// The only bucket the site uses is the public one for listing photos.
const EXPECTED_BUCKETS = { "housing-photos": true };
const buckets = await call(env, SERVICE, "/storage/v1/bucket");
if (!Array.isArray(buckets.body)) {
  record("WARN", "storage buckets", `could not be listed (HTTP ${buckets.status})`);
} else {
  for (const bucket of buckets.body) {
    if (!(bucket.id in EXPECTED_BUCKETS)) {
      record("FAIL", `bucket ${bucket.id}`, "exists but the site no longer uses it: empty and delete it");
    } else if (bucket.public !== EXPECTED_BUCKETS[bucket.id]) {
      record("FAIL", `bucket ${bucket.id}`, `public=${bucket.public}, expected ${EXPECTED_BUCKETS[bucket.id]}`);
    } else {
      record("PASS", `bucket ${bucket.id}`, `public=${bucket.public}, as expected`);
    }
  }
}

// ── 5. Sign-up settings ──────────────────────────────────────────────────────
const settings = await call(env, ANON, "/auth/v1/settings");
if (settings.status !== 200) {
  record("WARN", "auth settings", `could not be read (HTTP ${settings.status})`);
} else if (settings.body.mailer_autoconfirm) {
  record("FAIL", "email confirmation", "is OFF: anyone can register an address they do not own, including an admin address");
} else {
  record("PASS", "email confirmation", "is required before an account can sign in");
}

// ── 6. Admin accounts ────────────────────────────────────────────────────────
// Admin rights follow the email address (ADMIN_EMAILS). An address listed there
// with no confirmed account behind it is an admin seat waiting to be claimed.
const adminEmails = (env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
if (adminEmails.length === 0) {
  record("WARN", "admin accounts", "ADMIN_EMAILS is empty in .env.local");
} else {
  const users = [];
  for (let page = 1; ; page++) {
    const response = await call(env, SERVICE, `/auth/v1/admin/users?page=${page}&per_page=1000`);
    const batch = response.body?.users ?? [];
    users.push(...batch);
    if (batch.length < 1000) break;
  }
  adminEmails.forEach((email, index) => {
    const user = users.find((u) => (u.email ?? "").toLowerCase() === email);
    if (user?.email_confirmed_at) record("PASS", `admin address #${index + 1}`, "has a confirmed account");
    else record("FAIL", `admin address #${index + 1}`, user ? "account exists but is not confirmed" : "no account: whoever registers it becomes an admin");
  });
}

// ── 7. Migrations in the repository that the database has not received ───────
const migrationsDir = path.join(repoRoot, "supabase/migrations");
const files = fs.existsSync(migrationsDir)
  ? fs.readdirSync(migrationsDir).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort()
  : [];
const applied = await call(env, SERVICE, "/rest/v1/applied_migrations?select=version");
const appliedVersions = new Set(Array.isArray(applied.body) ? applied.body.map((row) => row.version) : []);
if (!Array.isArray(applied.body)) {
  record(files.length ? "FAIL" : "INFO", "migrations", `the tracking table is missing: none of the ${files.length} file(s) in supabase/migrations is recorded as applied`);
}
for (const file of files) {
  const version = file.slice(0, 14);
  if (appliedVersions.has(version)) record("PASS", `migration ${file}`, "applied");
  else if (Array.isArray(applied.body)) record("FAIL", `migration ${file}`, "NOT applied to the live database");
}

// ── Report ───────────────────────────────────────────────────────────────────
const width = Math.max(...results.map((r) => r.check.length));
for (const r of results) console.log(`${r.verdict.padEnd(4)}  ${r.check.padEnd(width)}  ${r.detail}`);
const tally = (v) => results.filter((r) => r.verdict === v).length;
console.log(`\n${tally("PASS")} passed, ${tally("FAIL")} failed, ${tally("WARN")} to check by hand, ${tally("INFO")} informational.`);
process.exit(tally("FAIL") > 0 ? 1 : 0);
