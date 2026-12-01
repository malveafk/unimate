// Does the copy of the catalogue in Supabase still match the repository?
//
//   npm run audit:db
//
// app/data/universities.ts is the source of truth. seed.ts copies it into the
// tables `universities`, `bachelors` and `courses`. The copy is only as fresh
// as the last time somebody ran the seed, so it drifts every time the file
// changes. This script lists exactly what differs, field by field, so the seed
// can be reviewed before it is run.
//
// Read-only: it uses the public anon key (the three tables are public to read)
// and never writes. The values it prints are catalogue text, not personal data.
//
// Exit code 0 = identical, 1 = differences found, 2 = could not run.

import { universities } from "../../app/data/universities";
import { loadEnv, readAll } from "./env.mjs";

const env = loadEnv();
const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

type Row = Record<string, unknown>;
const [dbUniversities, dbBachelors, dbCourses] = (await Promise.all([
  readAll(env, key, "universities", "*"),
  readAll(env, key, "bachelors", "*"),
  readAll(env, key, "courses", "id,bachelor_id,name,name_en,credits,year"),
])) as [Row[], Row[], Row[]];

let differences = 0;
const say = (line: string) => console.log(line);
const joined = (v: unknown) => (Array.isArray(v) ? v.join(", ") : String(v ?? ""));

// Static field -> database column, mirroring the upsert in seed.ts.
const FIELDS: [keyof (typeof universities)[number], string][] = [
  ["name", "name"],
  ["city", "city"],
  ["country", "country"],
  ["flag", "flag"],
  ["tuition", "tuition"],
  ["livingCost", "living_cost"],
  ["teaching", "teaching"],
  ["languages", "languages"],
  ["strengths", "strengths"],
  ["description", "description"],
  ["cityVibe", "city_vibe"],
  ["website", "website"],
  ["ranking", "ranking"],
];

// ── Universities ─────────────────────────────────────────────────────────────
const dbById = new Map(dbUniversities.map((u) => [u.id as string, u]));
for (const uni of universities) {
  const row = dbById.get(uni.id);
  if (!row) {
    differences++;
    say(`+ university "${uni.id}" is in the file but not in the database`);
    continue;
  }
  for (const [field, column] of FIELDS) {
    const wanted = joined(uni[field]);
    const live = joined(row[column]);
    if (wanted !== live) {
      differences++;
      say(`~ ${uni.id}.${String(field)}`);
      say(`    database: ${live || "(empty)"}`);
      say(`    file:     ${wanted || "(empty)"}`);
    }
  }
}
for (const row of dbUniversities) {
  if (!universities.some((u) => u.id === row.id)) {
    differences++;
    // seed.ts never deletes a university, so one removed from the file stays here until removed by hand.
    say(`- university "${row.id}" is in the database but not in the file (seed.ts will NOT remove it)`);
  }
}

// ── Bachelors and their courses ──────────────────────────────────────────────
const fileBachelors = new Map<string, (typeof universities)[number]["bachelors"][number]>();
for (const uni of universities) for (const b of uni.bachelors) fileBachelors.set(`${uni.id}__${b.id}`, b);
const dbBachelorById = new Map(dbBachelors.map((b) => [b.id as string, b]));

const coursesByBachelor = new Map<string, Row[]>();
for (const course of dbCourses) {
  const bucket = coursesByBachelor.get(course.bachelor_id as string) ?? [];
  bucket.push(course);
  coursesByBachelor.set(course.bachelor_id as string, bucket);
}
const courseIndex = (id: string) => Number(id.slice(id.lastIndexOf("__c") + 3));

for (const [id, bachelor] of fileBachelors) {
  const row = dbBachelorById.get(id);
  if (!row) {
    differences++;
    say(`+ bachelor "${id}" is in the file but not in the database`);
    continue;
  }
  for (const [field, column] of [["name", "name"], ["duration", "duration"], ["language", "language"], ["description", "description"]] as const) {
    if (String(bachelor[field] ?? "") !== String(row[column] ?? "")) {
      differences++;
      say(`~ ${id}.${field} differs`);
    }
  }
  const live = (coursesByBachelor.get(id) ?? []).sort((a, b) => courseIndex(a.id as string) - courseIndex(b.id as string));
  const same =
    live.length === bachelor.courses.length &&
    bachelor.courses.every(
      (c, i) =>
        c.name === live[i].name &&
        (c.nameEn ?? null) === (live[i].name_en ?? null) &&
        (c.credits ?? null) === (live[i].credits ?? null) &&
        (c.year ?? null) === (live[i].year ?? null),
    );
  if (!same) {
    differences++;
    say(`~ ${id}: course list differs (file ${bachelor.courses.length}, database ${live.length})`);
  }
}
for (const id of dbBachelorById.keys()) {
  if (!fileBachelors.has(id)) {
    differences++;
    say(`- bachelor "${id}" is in the database but not in the file`);
  }
}

// ── Report ───────────────────────────────────────────────────────────────────
const fileCourses = [...fileBachelors.values()].reduce((n, b) => n + b.courses.length, 0);
say(`\nFile:     ${universities.length} universities, ${fileBachelors.size} bachelors, ${fileCourses} courses`);
say(`Database: ${dbUniversities.length} universities, ${dbBachelors.length} bachelors, ${dbCourses.length} courses`);
say(differences === 0 ? "\nThe database copy matches the file." : `\n${differences} difference(s). Review them, then bring the database in line with:  npx tsx --env-file=.env.local seed.ts`);
process.exit(differences === 0 ? 0 : 1);
