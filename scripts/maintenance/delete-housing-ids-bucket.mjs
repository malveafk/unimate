// One-off: empty and delete the private storage bucket "housing-ids".
//
//   node scripts/maintenance/delete-housing-ids-bucket.mjs            (dry run: only counts)
//   node scripts/maintenance/delete-housing-ids-bucket.mjs --confirm  (deletes)
//
// IRREVERSIBLE with --confirm: the files are gone for good, there is no bin.
//
// Why. The bucket held the identity documents students uploaded for the ID
// check. The ID check was removed in November 2026
// (supabase/remove_roommates_idcheck_chat.sql), and that file says the bucket
// has to be emptied and deleted by hand, because deleting rows from
// storage.objects in SQL leaves the files themselves in storage. The December
// audit found the bucket still there, with a document in it. Nothing on the
// site reads or writes it any more, so there is no reason to keep an identity
// document: a file we no longer hold cannot leak.
//
// Without --confirm the script changes nothing and prints what it would
// delete: how many files, their type, size and upload date. Never a file name
// (it may contain a person's name) and never the content.
//
// After a real run, `npm run audit:live` must no longer report the bucket, and
// the "housing-ids" entry in app/api/account/delete/route.ts can be removed.

import { loadEnv, call } from "../audit/env.mjs";

const BUCKET = "housing-ids";
const confirm = process.argv.includes("--confirm");
const env = loadEnv();
const KEY = env.SUPABASE_SERVICE_ROLE_KEY;
const json = { "Content-Type": "application/json" };

/** Every file in the bucket, walking folders. Paths stay in memory only. */
async function listAll(prefix = "") {
  const response = await call(env, KEY, `/storage/v1/object/list/${BUCKET}`, {
    method: "POST",
    headers: json,
    body: JSON.stringify({ prefix, limit: 1000 }),
  });
  if (!Array.isArray(response.body)) {
    throw new Error(`could not list "${prefix || "/"}" (HTTP ${response.status})`);
  }
  const files = [];
  for (const entry of response.body) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    // A folder has no id; a file does.
    if (entry.id === null) files.push(...(await listAll(path)));
    else files.push({ path, type: entry.metadata?.mimetype ?? "unknown", size: entry.metadata?.size ?? 0, uploaded: (entry.created_at ?? "").slice(0, 10) });
  }
  return files;
}

const buckets = await call(env, KEY, "/storage/v1/bucket");
if (!Array.isArray(buckets.body)) {
  console.error(`Could not list the buckets (HTTP ${buckets.status}).`);
  process.exit(2);
}
if (!buckets.body.some((bucket) => bucket.id === BUCKET)) {
  console.log(`The bucket "${BUCKET}" does not exist. Nothing to do.`);
  process.exit(0);
}

const files = await listAll();
const folders = new Set(files.map((file) => file.path.split("/")[0]));
console.log(`Bucket "${BUCKET}": ${files.length} file(s) in ${folders.size} user folder(s).`);
files.forEach((file, index) => {
  console.log(`  file ${index + 1}: ${file.type}, ${Math.round(file.size / 1024)} KB, uploaded ${file.uploaded || "unknown"}`);
});

if (!confirm) {
  console.log("\nDry run: nothing was deleted. To delete these files and the bucket for good, run again with --confirm.");
  process.exit(0);
}

if (files.length > 0) {
  const removed = await call(env, KEY, `/storage/v1/object/${BUCKET}`, {
    method: "DELETE",
    headers: json,
    body: JSON.stringify({ prefixes: files.map((file) => file.path) }),
  });
  if (removed.status >= 300) {
    console.error(`Deleting the files failed (HTTP ${removed.status}). The bucket was not touched.`);
    process.exit(1);
  }
}

// Check before deleting the bucket: it must be empty now.
const left = await listAll();
if (left.length > 0) {
  console.error(`${left.length} file(s) are still there after the delete. The bucket was not deleted; run the script again.`);
  process.exit(1);
}

const dropped = await call(env, KEY, `/storage/v1/bucket/${BUCKET}`, { method: "DELETE" });
if (dropped.status >= 300) {
  console.error(`The files are gone but deleting the bucket itself failed (HTTP ${dropped.status}). Delete the empty bucket from the dashboard: Storage > ${BUCKET} > Delete bucket.`);
  process.exit(1);
}
console.log(`\nDeleted ${files.length} file(s) and the bucket "${BUCKET}".`);
