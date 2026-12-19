import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findUniversity, listUniversities, type Bachelor } from "../../../../utils/universities";
import { bachelorSources } from "../../../data/bachelorSources";
import { programmeDeadline } from "../../../../utils/deadlines";
import DeadlineCountdown from "../../../components/DeadlineCountdown";

// Server Component: the catalogue is a static module (utils/universities.ts),
// so the page is built ahead of time with the programme and its course list
// already in the HTML. Nothing on it needs the browser: no state, no event
// handlers.

// One page per programme, built at deploy time. A university or programme id
// that is not in the catalogue is still rendered on demand (dynamicParams keeps
// its default) and ends in notFound() below, so the answer is a real 404.
export function generateStaticParams() {
  return listUniversities().flatMap((uni) =>
    uni.bachelors.map((b) => ({ id: uni.id, bachelor: b.id }))
  );
}

// Search engines show about 155 characters of a description. Cut at the last
// whole word that fits, so the snippet never ends in the middle of a word.
// (The university page has the same helper: a page file can only export what
// Next.js expects, so the two cannot share it without a third file.)
function clip(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1); // one character is kept for the ellipsis
  const lastSpace = cut.lastIndexOf(" ");
  const words = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
  // Drop punctuation left hanging at the cut ("housing —" becomes "housing…").
  return `${words.replace(/[\s.,;:–—-]+$/, "")}…`;
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string; bachelor: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id, bachelor: bachelorId } = await params;
  const uni = findUniversity(id);
  const bachelor = uni?.bachelors.find((b) => b.id === bachelorId);
  // Unknown university or programme: the page answers 404 and keeps the site's
  // default metadata.
  if (!uni || !bachelor) return {};

  // No site name here: the root layout adds it through its title template.
  const title = `${bachelor.name} at ${uni.name}`;
  const description = clip(
    `${bachelor.name}: ${bachelor.duration}, taught in ${bachelor.language}, at ${uni.name} in ${uni.city}, ${uni.country}. ${bachelor.description}`
  );
  const path = `/universities/${uni.id}/${bachelor.id}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    // Next.js does not merge openGraph with the root layout's: a page that sets
    // it replaces the whole object. Start from what the layout defined (site
    // name, share image) and change only what belongs to this page.
    openGraph: { ...(await parent).openGraph, title, description, url: path },
  };
}

function ElectiveIcon() {
  // Two branches from one path: the student picks one of several options.
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-amber-400 shrink-0"
    >
      <path d="M3 14V9a3 3 0 0 1 3-3h7" />
      <path d="M3 9V2" />
      <path d="M10 3l3 3-3 3" />
    </svg>
  );
}

export default async function BachelorDetail({ params }: { params: Promise<{ id: string; bachelor: string }> }) {
  const { id, bachelor: bachelorId } = await params;
  const uni = findUniversity(id);
  if (!uni) notFound();
  const bachelor: Bachelor | undefined = uni.bachelors.find((b) => b.id === bachelorId);
  if (!bachelor) notFound();
  const deadline = programmeDeadline(uni.id, bachelor);

  const courses = bachelor.courses;
  const coursesByYear = courses.reduce<Record<number, typeof courses>>((acc, course) => {
    const year = course.year ?? 0;
    acc[year] = [...(acc[year] ?? []), course];
    return acc;
  }, {});
  const source = bachelorSources[`${uni.id}/${bachelor.id}`];
  const hasElectives = courses.some((c) => c.elective);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <nav className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-12 overflow-x-auto whitespace-nowrap pb-2">
        <Link href="/universities" className="hover:text-white transition-colors">
          Universities
        </Link>
        <span>/</span>
        <Link href={`/universities/${uni.id}`} className="hover:text-white transition-colors">
          {uni.name}
        </Link>
        <span>/</span>
        <span className="text-zinc-300">{bachelor.name}</span>
      </nav>

      <header className="mb-12">
        <div className="flex items-center gap-2 mb-4 text-zinc-400">
          <span className="text-xl">{uni.flag}</span>
          <span className="text-sm font-medium">{uni.name}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-8">{bachelor.name}</h1>

        <div className="flex flex-wrap gap-6 border-y border-white/5 py-6">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest">Duration</span>
            <span className="text-sm font-bold text-white">{bachelor.duration}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest">Language</span>
            <span className="text-sm font-bold text-white">{bachelor.language}</span>
          </div>
          {deadline && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest">
                {deadline.fromProgramme ? "Apply by (EU/EEA)" : "University deadline"}
              </span>
              <span className="text-sm font-bold text-white">{deadline.date}</span>
              <DeadlineCountdown deadline={deadline.date} compact />
            </div>
          )}
          {bachelor.limitedPlaces !== undefined && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest">Places</span>
              <span className="text-sm font-bold text-white">{bachelor.limitedPlaces ? "Limited (numerus fixus)" : "No numerus fixus"}</span>
            </div>
          )}
        </div>
        {bachelor.admissionSource && (
          <p className="text-[11px] text-zinc-500 mt-3">
            Deadline and places checked on the{" "}
            <a href={bachelor.admissionSource.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-300">official admission page</a>{" "}
            on {bachelor.admissionSource.checkedOn}.
          </p>
        )}
      </header>

      <div className="bg-zinc-900/30 border border-white/5 rounded-2xl p-8 mb-16">
        <h3 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-4">Programme Overview</h3>
        <p className="text-zinc-300 text-base leading-relaxed">{bachelor.description}</p>
      </div>

      {Object.keys(coursesByYear).length > 0 && (
        <div className="mb-16">
          <h3 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">Curriculum</h3>
          <p className="text-[11px] text-zinc-500 mb-6 leading-relaxed">
            {source ? (
              <>
                Compared with the official{" "}
                {source.sources.length > 1 ? "sources" : "source"} on {source.checkedOn}:{" "}
                {source.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && " · "}
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-zinc-700 underline-offset-2 hover:text-zinc-300"
                    >
                      {s.label}
                    </a>
                  </span>
                ))}
              </>
            ) : (
              "Official source for this course list not yet documented: check the university's website before relying on it."
            )}
          </p>
          {hasElectives && (
            <p className="flex items-center gap-2 text-[11px] text-zinc-400 mb-6">
              <ElectiveIcon />
              Elective: one of the options you choose from, not a course everyone takes.
            </p>
          )}
          <div className="flex flex-col gap-8">
            {Object.entries(coursesByYear)
              .sort(([a], [b]) => Number(a) - Number(b))
              .map(([year, yearCourses]) => (
                <div key={year}>
                  <h4 className="text-sm font-bold text-white mb-3">
                    {year === "0" ? "Courses" : `Year ${year}`}
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {yearCourses?.map((course, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between gap-4 text-sm text-zinc-300 border-b border-white/5 pb-2"
                      >
                        <span>
                          {course.elective && (
                            <span className="inline-flex align-[-2px] mr-2" title="Elective">
                              <ElectiveIcon />
                              <span className="sr-only">Elective: </span>
                            </span>
                          )}
                          {course.name}
                          {course.nameEn && (
                            <span className="block text-[11px] text-zinc-500">{course.nameEn}</span>
                          )}
                        </span>
                        {course.credits && (
                          <span className="text-[11px] font-mono text-zinc-500 whitespace-nowrap">
                            {course.credits}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      )}

      {courses.length === 0 && (
        <p className="text-[11px] text-zinc-500 mb-16 leading-relaxed">
          Course list not shown: we could not verify it against an official source. See the university&apos;s website for the current study plan.
        </p>
      )}

      <div className="mt-16 pt-12 border-t border-white/5 flex flex-wrap gap-4">
        <a
          href={uni.website}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl bg-white text-black text-sm font-bold transition-all hover:bg-zinc-200"
        >
          Official website
        </a>
        <Link
          href={`/careers?uni=${uni.id}&programme=${bachelor.id}`}
          className="px-6 py-3 rounded-xl bg-zinc-900 text-white text-sm font-bold border border-white/10 hover:border-white/20 transition-all"
        >
          Career outcomes
        </Link>
        <Link
          href="/chat"
          className="px-6 py-3 rounded-xl bg-zinc-900 text-white text-sm font-bold border border-white/10 hover:border-white/20 transition-all"
        >
          Ask Assistant
        </Link>
      </div>
    </div>
  );
}

