import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findUniversity, listUniversities } from "../../../utils/universities";
import { type CostSource } from "../../data/costSources";
import { costSourcesFor, costCheckedOn } from "../../../utils/costSources";
import { universityMeta } from "../../data/universityMeta";
import { bannerForCity } from "../../data/cityBanners";
import { getUniversityCosts, formatMoney } from "../../../utils/universityCosts";
import DeadlineCountdown from "../../components/DeadlineCountdown";
import ReadMore from "../../components/ReadMore";

// Server Component: the catalogue is a static module (utils/universities.ts),
// so the page is built ahead of time with the university already in the HTML.
// Nothing on it needs the browser: no state, no event handlers.

// One page per university, built at deploy time. An id that is not in the
// catalogue is still rendered on demand (dynamicParams keeps its default) and
// ends in notFound() below, so the visitor and the search engine get a real 404.
export function generateStaticParams() {
  return listUniversities().map((uni) => ({ id: uni.id }));
}

// Search engines show about 155 characters of a description. Cut at the last
// whole word that fits, so the snippet never ends in the middle of a word.
// (The programme page has the same helper: a page file can only export what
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
  { params }: { params: Promise<{ id: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params;
  const uni = findUniversity(id);
  // Unknown id: the page answers 404 and keeps the site's default metadata.
  if (!uni) return {};

  // No site name here: the root layout adds it through its title template.
  const title = `${uni.name}: programmes, tuition and living costs`;
  const description = clip(`${uni.name} in ${uni.city}, ${uni.country}. ${uni.description}`);
  const path = `/universities/${uni.id}`;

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

// Small line under a figure: where it comes from and when it was checked.
function SourceLine({ sources }: { sources?: CostSource[] }) {
  if (!sources?.length) {
    return <div className="mt-3 text-[11px] text-zinc-600 leading-relaxed">Source not yet documented</div>;
  }
  return (
    <div className="mt-3 text-[11px] text-zinc-500 leading-relaxed">
      {sources.map((s, i) => (
        <span key={s.url}>
          {i > 0 && " · "}
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-zinc-700 underline-offset-2 hover:text-zinc-300">
            {s.label}
          </a>
          {s.note && <> ({s.note})</>}
        </span>
      ))}
      {" "}· checked {costCheckedOn(sources)}
    </div>
  );
}

export default async function UniversityDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const uni = findUniversity(id);
  if (!uni) notFound();

  const banner = bannerForCity(uni.city);
  const meta = universityMeta[uni.id];
  const costs = getUniversityCosts(uni);
  const englishCount = uni.bachelors.filter((b) => /english/i.test(b.language)).length;

  type Glance = { label: string; icon: string; value: string; sub?: string; rgb: string; highlight?: boolean; deadline?: string };
  const glance: Glance[] = [
    {
      label: "Total per year", icon: "💶", highlight: true, rgb: "201,163,92",
      value: costs.total ? formatMoney(costs.total) : "See below",
      sub: costs.total ? "Tuition + 12 months of living costs" : "Tuition and living costs are in different currencies",
    },
    {
      label: "Tuition", icon: "🎓", rgb: "52,211,153",
      value: costs.tuition ? formatMoney(costs.tuition) : "See below",
      sub: costs.tuition ? "Per year, EU/EEA rate" : undefined,
    },
    {
      label: "Living costs", icon: "🏠", rgb: "96,165,250",
      value: costs.living ? `${formatMoney(costs.living)}` : "See below",
      sub: costs.living ? "Per month: rent, food, transport" : undefined,
    },
    {
      label: "Apply by", icon: "📅", rgb: "244,114,182",
      value: meta ? meta.applicationDeadline : "Check the website",
      sub: meta ? "Main deadline. Some programmes differ" : undefined,
      deadline: meta?.applicationDeadline,
    },
    {
      label: "Language", icon: "🗣️", rgb: "167,139,250",
      value: englishCount > 0 ? "English-taught" : uni.languages[0] ?? "—",
      sub: uni.bachelors.length > 0
        ? englishCount > 0
          ? `${englishCount} of ${uni.bachelors.length} programme${uni.bachelors.length === 1 ? "" : "s"} on 4UNI in English`
          : `Programmes on 4UNI are taught in ${uni.languages.join(" / ")}`
        : undefined,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link
        href="/universities"
        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors mb-6"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back to universities
      </Link>

      {/* ── Hero: city photo with the name on top ───────────────── */}
      <header className="mb-10">
        <div
          style={{
            position: "relative", overflow: "hidden", borderRadius: 22,
            // The ranking, the name and the photo credit are stacked one under
            // the other, so on a phone they push each other down and the box
            // grows. Before, each was pinned to its own corner of a box of
            // fixed height, and on a narrow screen they landed on top of each other.
            minHeight: "clamp(200px, 30vw, 300px)",
            display: "flex", flexDirection: "column",
            border: "1px solid var(--border)",
            background: "linear-gradient(135deg, rgba(201,163,92,0.35), rgba(244,114,182,0.22) 50%, rgba(96,165,250,0.3))",
          }}
        >
          {banner && (
            /* eslint-disable-next-line @next/next/no-img-element -- remote Commons photo, sized by the URL */
            <img
              src={banner.src}
              alt={banner.caption || `${uni.city}`}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
          {/* Darkens the bottom so the name stays readable on any photo. */}
          <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.85) 100%)" }} />

          {uni.ranking && (
            <div style={{ position: "relative", alignSelf: "flex-end", margin: "14px 14px 0", maxWidth: "max(60%, 300px)", padding: "5px 11px", borderRadius: 14, background: "rgba(10,10,10,0.6)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)", fontSize: 11.5, fontFamily: "var(--font-mono)", color: "#f5f5f5" }}>
              🏆 {uni.ranking}
            </div>
          )}

          {/* The photo credit sits under this block, where its bottom padding used to be. */}
          <div style={{ position: "relative", marginTop: "auto", padding: "clamp(16px, 3vw, 28px)", paddingBottom: banner ? 0 : undefined }}>
            <div style={{ fontSize: 34, lineHeight: 1, marginBottom: 8 }}>{uni.flag}</div>
            <h1 style={{ fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-1px", color: "#fff", margin: 0, lineHeight: 1.05, textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}>
              {uni.name}
            </h1>
            <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.85)", fontWeight: 600, fontSize: 15 }}>
              📍 {uni.city}, {uni.country}
            </p>
          </div>

          {banner && (
            <a
              href={banner.credit}
              target="_blank"
              rel="noopener noreferrer"
              style={{ position: "relative", alignSelf: "flex-end", margin: "8px 12px", fontSize: 10, lineHeight: "12px", textAlign: "right", color: "rgba(255,255,255,0.6)", textDecoration: "none" }}
            >
              {banner.caption ? `${banner.caption} · ` : ""}Photo: Wikimedia Commons
            </a>
          )}
        </div>

        {/* ── At a glance: the numbers students and parents look for first ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(160px, 100%), 1fr))", gap: 10, marginTop: 16 }}>
          {glance.map((g) => (
            <div
              key={g.label}
              style={{
                borderRadius: 16, padding: "16px 16px 14px",
                background: g.highlight
                  ? "linear-gradient(150deg, rgba(201,163,92,0.22), rgba(201,163,92,0.05))"
                  : `linear-gradient(150deg, rgba(${g.rgb},0.12), rgba(${g.rgb},0.03))`,
                border: `1px solid ${g.highlight ? "rgba(201,163,92,0.45)" : `rgba(${g.rgb},0.28)`}`,
              }}
            >
              <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.12em", color: g.highlight ? "var(--accent)" : `rgb(${g.rgb})`, marginBottom: 6 }}>
                {g.icon} {g.label}
              </div>
              <div style={{ fontSize: g.highlight ? 22 : 18, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.4px", lineHeight: 1.2 }}>
                {g.value}
              </div>
              {g.sub && <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 5, lineHeight: 1.4 }}>{g.sub}</div>}
              {g.deadline && <div style={{ marginTop: 8 }}><DeadlineCountdown deadline={g.deadline} /></div>}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <ReadMore text={uni.description} />
        </div>
      </header>

      <h3 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-4">Costs in detail, with sources</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
        {[
          { label: "Tuition", value: uni.tuition, color: "text-emerald-400", sources: costSourcesFor(uni.id, "tuition"), sourced: true },
          { label: "Living Cost", value: uni.livingCost, color: "text-white", sources: costSourcesFor(uni.id, "livingCost"), sourced: true },
          { label: "Teaching", value: uni.teaching, color: "text-white", sources: undefined, sourced: false },
        ].map((stat, i) => (
          <div key={i} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">{stat.label}</div>
            <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
            {stat.sourced && <SourceLine sources={stat.sources} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h3 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-6">Strengths</h3>
          <div className="flex flex-wrap gap-2">
            {uni.strengths.map((s) => (
              <span key={s} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-zinc-300">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-6">Languages</h3>
          <div className="flex flex-wrap gap-2">
            {uni.languages.map((l) => (
              <span
                key={l}
                className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 font-medium"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="mb-20">
        <h2 className="text-2xl font-bold tracking-tight mb-8">Bachelor Programmes</h2>
        <div className="space-y-4">
          {uni.bachelors.map((b) => (
            <Link
              key={b.id}
              href={`/universities/${uni.id}/${b.id}`}
              className="group block p-6 rounded-2xl border border-white/10 bg-zinc-900/30 transition-all hover:border-white/20 hover:bg-zinc-900/50"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-zinc-200">{b.name}</h4>
                  <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      {b.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                      {b.language}
                    </span>
                    {b.applicationDeadline && (
                      <span className="flex items-center gap-1.5" title="Application deadline for EU/EEA applicants to this programme">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Apply by {b.applicationDeadline}
                      </span>
                    )}
                    {b.limitedPlaces && <span className="text-amber-400/90">Limited places</span>}
                  </div>
                  {b.applicationDeadline && <div className="mt-2"><DeadlineCountdown deadline={b.applicationDeadline} compact /></div>}
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 transition-all group-hover:bg-white group-hover:text-black">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="flex justify-center pt-8 border-t border-white/5">
        <a
          href={uni.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-black font-bold transition-all hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          Visit Official Website
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      </div>
    </div>
  );
}

