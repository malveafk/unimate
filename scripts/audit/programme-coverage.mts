/**
 * Coverage report for the catalogue: where the data is thin or has holes.
 *
 *   npm run audit:coverage            (or: npx tsx scripts/audit/programme-coverage.mts)
 *   npm run audit:coverage -- --min 5 (threshold for "few programmes", default 3)
 *
 * Reads app/data/universities.ts only. It reports and never edits: what to do
 * about each line (add programmes, find the missing year on the official study
 * plan, or accept the gap because the source itself lists no year) is a human
 * decision, recorded in university-data-log.md.
 *
 * Sections:
 *   1. Universities with fewer than N bachelor programmes on the site.
 *   2. Curricula with a missing year: duration says N years, but some year in
 *      1..N has no course. A year that is missing on purpose (e.g. it depends on
 *      the track the student picks) still shows here; the description should say so.
 *   3. Curricula with courses but no year on any of them (nothing to compare).
 *   4. Programmes with no courses at all.
 *
 * Exit code is always 0: this is a report, not a gate.
 */
import { universities } from "../../app/data/universities";

const argMin = process.argv.indexOf("--min");
const MIN = argMin > 0 ? Number(process.argv[argMin + 1]) : 3;

const few: string[] = [];
const missingYear: string[] = [];
const noYears: string[] = [];
const noCourses: string[] = [];

for (const u of universities) {
  if (u.bachelors.length < MIN) few.push(`${u.id} (${u.name}): ${u.bachelors.length} programme${u.bachelors.length === 1 ? "" : "s"}`);
  for (const b of u.bachelors) {
    const id = `${u.id}/${b.id}`;
    if (b.courses.length === 0) { noCourses.push(id); continue; }
    const years = new Set(b.courses.map((c) => c.year).filter((y): y is NonNullable<typeof y> => y !== undefined));
    if (years.size === 0) { noYears.push(`${id} (${b.courses.length} courses)`); continue; }
    const dur = Math.ceil(Number(b.duration.match(/\d+(\.\d+)?/)?.[0] ?? 0));
    if (!dur) continue;
    const missing: number[] = [];
    for (let y = 1; y <= dur; y++) if (!years.has(y as never)) missing.push(y);
    if (missing.length) {
      const mentioned = /not listed|omitted|depends on|chosen from|no year|track/i.test(b.description) ? " · the description mentions a gap" : "";
      missingYear.push(`${id}: duration "${b.duration}", no course in year ${missing.join(", ")}${mentioned}`);
    }
  }
}

const section = (title: string, rows: string[]) => {
  console.log(`\n${title}: ${rows.length}`);
  for (const r of rows) console.log(`  ${r}`);
};
const total = universities.reduce((s, u) => s + u.bachelors.length, 0);
console.log(`Catalogue: ${universities.length} universities, ${total} programmes`);
section(`1. Universities with fewer than ${MIN} programmes`, few);
section("2. Curricula with a missing year", missingYear);
section("3. Curricula with no year on any course", noYears);
section("4. Programmes with no courses", noCourses);
