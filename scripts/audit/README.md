# Pre-release checks

Three checks to run before every release. They exist because of what the
December 2026 audit found: the repository described a database that was not the
one actually running. Reading the code could not have shown that; asking the
live system did.

| Command | Question it answers | Touches the network |
|---------|---------------------|---------------------|
| `npm run audit:live` | What can a stranger do with the live database? Which migrations has it not received? | Yes, read-only |
| `npm run audit:catalogue` | Is the catalogue consistent with itself (ids, coordinates, sources, costs)? | No |
| `npm run audit:db` | Does the copy of the catalogue in Supabase still match the file? | Yes, read-only |
| `npm run audit` | All three, one after the other. | Yes, read-only |

Each one exits with code 0 when nothing failed and 1 when something did, so
they can gate a release script.

They need `.env.local` in the repository root, with the same three Supabase
variables the site uses. Nothing they print contains a key, an email address,
an IP address or the content of a private row: counts and yes/no answers only.

## Reading `audit:live`

Each line starts with a verdict.

- `PASS`: checked and fine.
- `FAIL`: fix before releasing. A private table readable with the public key, a
  function the public can call, a bucket that should not exist, a migration in
  the repository that the live database never received.
- `WARN`: could not be decided automatically, usually because a table is empty
  and "protected" looks the same as "no rows". Check by hand or run again when
  there is data.
- `INFO`: something does not exist on the live database. Expected for a table
  whose migration has not been applied yet.

The check on functions sends one request per function, built so that it cannot
write: the number argument is text that cannot be converted, so the call stops
either at the permission check (good) or at the conversion (bad, the public can
reach it), and the function body never runs in either case.

## When you add something

- A new table with personal data: add its name to `PRIVATE_TABLES` in
  `live-access.mjs`.
- A new function the public must not call: add it to the list in section 3 of
  the same file, with one argument that cannot be converted to its type.
- A new storage bucket: add it to `EXPECTED_BUCKETS`.
- A new file keyed by university or bachelor id: add an `orphan(...)` line in
  `catalogue-integrity.mts`.
