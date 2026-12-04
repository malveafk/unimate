// Is the catalogue consistent with itself?
//
//   npm run audit:catalogue
//
// The catalogue is spread over several files keyed by university id and by
// "<university>/<bachelor>". Nothing but convention keeps those keys in step,
// and a key that does not line up fails silently: a university with no
// coordinates simply is not on the map. This script checks every cross
// reference. It reads files only: no network, no database.
//
// Exit code 0 = no error (warnings may remain), 1 = at least one error.

import { universities } from "../../app/data/universities";
import { universityCoords } from "../../app/data/university-coords";
import { universityMeta } from "../../app/data/universityMeta";
import { bachelorSources } from "../../app/data/bachelorSources";
import { costSources } from "../../app/data/costSources";
import { reportedOutcomes } from "../../app/data/careerOutcomes";
import { news } from "../../app/data/news";
import { getUniversityCosts } from "../../utils/universityCosts";

const errors: string[] = [];
const warnings: string[] = [];
const urlSafe = /^[a-z0-9-]+$/;
const duplicates = (values: string[]) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
const list = (values: string[], max = 12) => values.slice(0, max).join(", ") + (values.length > max ? `, … (+${values.length - max})` : "");

const ids = universities.map((u) => u.id);
const bachelorKeys: string[] = [];

// ── Ids: unique, and safe to put in a URL ────────────────────────────────────
for (const id of duplicates(ids)) errors.push(`duplicate university id "${id}"`);
for (const id of ids.filter((i) => !urlSafe.test(i))) errors.push(`university id "${id}" is not URL-safe`);

for (const uni of universities) {
  const bachelorIds = uni.bachelors.map((b) => b.id);
  for (const id of duplicates(bachelorIds)) errors.push(`${uni.id}: duplicate bachelor id "${id}"`);
  for (const b of uni.bachelors) {
    bachelorKeys.push(`${uni.id}/${b.id}`);
    if (!urlSafe.test(b.id)) errors.push(`${uni.id}/${b.id}: bachelor id is not URL-safe`);
    // "/universities/<id>/apply" is a real route: a bachelor with this id would be unreachable.
    if (b.id === "apply") errors.push(`${uni.id}: a bachelor cannot be called "apply" (it would collide with the apply guide route)`);
    // seed.ts stores bachelors as "<university>__<bachelor>" and splits on the first "__".
    if (b.id.includes("__") || uni.id.includes("__")) errors.push(`${uni.id}/${b.id}: "__" is reserved by seed.ts`);
  }
  if (uni.bachelors.length === 0) warnings.push(`${uni.id}: no bachelor programmes`);
  if (!/^https:\/\//.test(uni.website)) errors.push(`${uni.id}: website is not an https URL`);
}

// ── Every side file must point at something that exists ──────────────────────
const orphan = (name: string, keys: string[], known: string[]) => {
  const unknown = keys.filter((k) => !known.includes(k));
  if (unknown.length) errors.push(`${name} has entries for unknown keys: ${list(unknown)}`);
};
orphan("university-coords.ts", Object.keys(universityCoords), ids);
orphan("universityMeta.ts", Object.keys(universityMeta), ids);
orphan("costSources.ts", Object.keys(costSources), ids);
orphan("bachelorSources.ts", Object.keys(bachelorSources), bachelorKeys);
orphan("careerOutcomes.ts (reportedOutcomes)", Object.keys(reportedOutcomes), bachelorKeys);

// ── What each university needs in order to show up properly ──────────────────
const missingMeta = ids.filter((id) => !(id in universityMeta));
if (missingMeta.length) errors.push(`no entry in universityMeta.ts (filters and requirements break): ${list(missingMeta)}`);

const missingCoords = ids.filter((id) => !(id in universityCoords));
if (missingCoords.length) warnings.push(`not on the map, no coordinates in university-coords.ts (${missingCoords.length}): ${list(missingCoords)}`);

const emptyCurriculum = universities.flatMap((u) => u.bachelors.filter((b) => b.courses.length === 0).map((b) => `${u.id}/${b.id}`));
if (emptyCurriculum.length) warnings.push(`bachelors with no courses listed (${emptyCurriculum.length}): ${list(emptyCurriculum, 20)}`);

const noBachelorSource = bachelorKeys.filter((k) => !(k in bachelorSources));
if (noBachelorSource.length) warnings.push(`bachelors with no curriculum source in bachelorSources.ts (${noBachelorSource.length}): ${list(noBachelorSource, 20)}`);

const noCostSource = ids.filter((id) => !(id in costSources));
if (noCostSource.length) warnings.push(`universities with no documented cost source in costSources.ts: ${noCostSource.length} of ${ids.length}`);

// ── Costs must parse into numbers the compare page can use ───────────────────
for (const uni of universities) {
  try {
    const costs = getUniversityCosts(uni);
    const text = JSON.stringify(costs);
    if (/NaN|Infinity/.test(text)) errors.push(`${uni.id}: tuition/living cost parses to NaN or Infinity`);
    if (!costs.tuition && !costs.living) warnings.push(`${uni.id}: neither tuition nor living cost could be parsed`);
  } catch (error) {
    errors.push(`${uni.id}: getUniversityCosts throws (${error instanceof Error ? error.message : error})`);
  }
}

// ── News ─────────────────────────────────────────────────────────────────────
for (const id of duplicates(news.map((n) => String(n.id)))) errors.push(`duplicate news id "${id}"`);
for (const item of news) if (!/^https:\/\//.test(item.link ?? "")) errors.push(`news ${item.id}: link is not an https URL`);

// ── Report ───────────────────────────────────────────────────────────────────
const courses = universities.reduce((n, u) => n + u.bachelors.reduce((m, b) => m + b.courses.length, 0), 0);
console.log(`Catalogue: ${ids.length} universities, ${bachelorKeys.length} bachelors, ${courses} courses, ${news.length} news items.\n`);
for (const e of errors) console.log(`ERROR  ${e}`);
for (const w of warnings) console.log(`WARN   ${w}`);
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length > 0 ? 1 : 0);
