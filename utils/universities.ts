import { universities as staticUniversities, type University as StaticUniversity } from "../app/data/universities";

// The catalogue has ONE source: app/data/universities.ts.
//
// Until December 2026 the pages read universities from Supabase and fell back
// to that file only when Supabase was unreachable, while the chatbot
// (utils/knowledge/context.ts) always read the file. Two readers of two copies:
// every edit to the file that was not followed by a run of seed.ts left the
// pages and the chatbot quoting different tuition fees for the same university
// (8 universities, on the day of the audit). Reading the database also cost
// six requests and an empty first paint on every page, for data that was
// already in the bundle as the fallback.
//
// So the pages now read the file too. Same data everywhere, no request, no
// loading state, and the content is in the server-rendered HTML where search
// engines can see it. The Supabase tables `universities`, `bachelors` and
// `courses` stay as a copy kept by seed.ts (`npm run audit:db` shows whether
// the copy is current); nothing on the site reads them any more, so an edit
// made directly in the database does not reach the site. Edit the file.

export type Course = {
  name: string;
  nameEn?: string;
  credits?: string;
  year?: number;
};

export type Bachelor = {
  id: string;
  university_id: string;
  name: string;
  duration: string;
  language: string;
  description: string;
  courses: Course[];
};

export type University = {
  id: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  tuition: string;
  livingCost: string;
  teaching: string;
  languages: string[];
  strengths: string[];
  description: string;
  cityVibe: string | null;
  website: string;
  ranking: string | null;
  bachelors: Bachelor[];
};

function mapStaticUniversity(uni: StaticUniversity): University {
  return {
    id: uni.id,
    name: uni.name,
    city: uni.city,
    country: uni.country,
    flag: uni.flag,
    tuition: uni.tuition,
    livingCost: uni.livingCost,
    teaching: uni.teaching,
    languages: uni.languages,
    strengths: uni.strengths,
    description: uni.description,
    cityVibe: uni.cityVibe ?? null,
    website: uni.website,
    ranking: uni.ranking ?? null,
    bachelors: uni.bachelors.map((b) => ({
      id: b.id,
      university_id: uni.id,
      name: b.name,
      duration: b.duration,
      language: b.language,
      description: b.description,
      courses: b.courses,
    })),
  };
}

// Built once per module instance (once per server process, once per browser tab).
const catalogue: University[] = staticUniversities.map(mapStaticUniversity);
const byId = new Map(catalogue.map((uni) => [uni.id, uni]));

/**
 * Every university with its bachelors and courses, in the order of the file.
 * A new array each time, so a caller that sorts or filters in place cannot
 * reorder the list for everybody else.
 */
export function listUniversities(): University[] {
  return [...catalogue];
}

/** One university by id, or null when the id is not in the catalogue. */
export function findUniversity(id: string): University | null {
  return byId.get(id) ?? null;
}

// TRANSITION ONLY: the promise-returning versions the pages used while the data
// came from Supabase. They are removed once every caller has moved to the two
// functions above.
export async function getUniversities(): Promise<University[]> {
  return listUniversities();
}
export async function getUniversity(id: string): Promise<University | null> {
  return findUniversity(id);
}
