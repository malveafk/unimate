"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { faculties } from "../data/universities";
import { universityMeta } from "../data/universityMeta";
import { listUniversities, type University } from "../../utils/universities";
import { formatCurrency } from "@/utils/formatCurrency";
import {
  getUniversityCosts,
  formatMoney,
  comparableTuition,
  comparableLiving,
  getBestFor,
} from "../../utils/universityCosts";
import dynamic from "next/dynamic";
import DeadlineCountdown from "../components/DeadlineCountdown";

const UniversityMap = dynamic(() => import("../components/UniversityMap"), { ssr: false });
import EuropeMapPicker from "../components/EuropeMapPicker";

// Each nav item gets its own color from a small coordinated palette (all
// already used elsewhere in the app — blue for info, green for compare,
// violet for AI, gold for the primary CTA) so every entry is a little
// highlighted "box" instead of the entries being plain grey.
const NAV_ITEMS = [
  {
    label: "Apply Guide",
    href: "/apply",
    color: "201,163,92", // gold — matches the site's primary accent
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
  },
  {
    label: "Compare",
    href: "/compare",
    color: "52,211,153", // green
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>
      </svg>
    ),
  },
  {
    label: "Career Outcomes",
    href: "/careers",
    color: "96,165,250", // blue
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>
      </svg>
    ),
  },
  {
    label: "AI Chat",
    href: "/chat",
    color: "167,139,250", // violet
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
];

const TUITION_BRACKETS = [
  { label: "Any", value: "any" },
  { label: "Free – €500", value: "free", max: 500 },
  { label: "€500 – €3k", value: "low", min: 500, max: 3000 },
  { label: "€3k – €10k", value: "mid", min: 3000, max: 10000 },
  { label: "€10k+", value: "high", min: 10000 },
];

const LIVING_BRACKETS = [
  { label: "Any", value: "any" },
  { label: "Under €900", value: "budget", max: 900 },
  { label: "€900 – €1,200", value: "moderate", min: 900, max: 1200 },
  { label: "€1,200+", value: "high", min: 1200 },
];

const DEADLINE_BRACKETS = [
  { label: "Any", value: "any" },
  { label: "Jan – Mar", value: "q1", min: 1, max: 3 },
  { label: "Apr – Jun", value: "q2", min: 4, max: 6 },
  { label: "Jul – Sep", value: "q3", min: 7, max: 9 },
  { label: "Oct – Dec", value: "q4", min: 10, max: 12 },
];

// The catalogue is a static module (utils/universities.ts): read once, with no
// request, so the first render (and the server HTML) already has every
// university.
const universities: University[] = listUniversities();

export default function Universities() {
  const [browsingCountry, setBrowsingCountry] = useState<string | null>(null);
  const [selectedFaculty, setSelectedFaculty] = useState("all");
  const [search, setSearch] = useState("");
  const [tuitionFilter, setTuitionFilter] = useState("any");
  const [livingFilter, setLivingFilter] = useState("any");
  const [deadlineFilter, setDeadlineFilter] = useState("any");
  const [filtersVisible, setFiltersVisible] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  // How countries are shown before one is picked: the cards, or a map of Europe
  const [countryView, setCountryView] = useState<"cards" | "map">("cards");
  const pathname = usePathname();

  // When a card is expanded, the floating toolbar's Apply Guide / AI Chat
  // entries should deep-link straight to that university instead of
  // dropping the user back into the generic picker/chat.
  const expandedUni = expandedId ? universities.find(u => u.id === expandedId) ?? null : null;

  const filtered = universities.filter((u) => {
    const meta = universityMeta[u.id];
    const costs = getUniversityCosts(u);

    const matchCountry = !browsingCountry || u.country === browsingCountry;
    const matchSearch =
      search === "" ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.city.toLowerCase().includes(search.toLowerCase()) ||
      u.strengths.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const facultyDef = faculties.find(f => f.code === selectedFaculty);
    const matchFaculty =
      selectedFaculty === "all" ||
      (facultyDef?.keywords ?? []).some(kw =>
        u.strengths.some(s => s.toLowerCase().includes(kw.toLowerCase()))
      );

    const matchTuition = (() => {
      if (tuitionFilter === "any") return true;
      const b = TUITION_BRACKETS.find(x => x.value === tuitionFilter);
      if (!b) return true;
      const t = comparableTuition(costs);
      if (t === null) return true; // not derivable → don't hide the university
      if (b.min !== undefined && t < b.min) return false;
      if (b.max !== undefined && t >= b.max) return false;
      return true;
    })();

    const matchLiving = (() => {
      if (livingFilter === "any") return true;
      const b = LIVING_BRACKETS.find(x => x.value === livingFilter);
      if (!b) return true;
      const avg = comparableLiving(costs);
      if (avg === null) return true; // not derivable → don't hide the university
      if (b.min !== undefined && avg < b.min) return false;
      if (b.max !== undefined && avg >= b.max) return false;
      return true;
    })();

    const matchDeadline = (() => {
      if (deadlineFilter === "any" || !meta) return true;
      const b = DEADLINE_BRACKETS.find(x => x.value === deadlineFilter);
      if (!b || b.min === undefined) return true;
      if (meta.applicationDeadlineMonth === null) return false;
      return meta.applicationDeadlineMonth >= b.min! && meta.applicationDeadlineMonth <= b.max!;
    })();

    return matchCountry && matchSearch && matchFaculty && matchTuition && matchLiving && matchDeadline;
  });

  // Country summary cards, built from the filtered list so search and filters
  // narrow the grid before a country is picked (with no country picked,
  // `filtered` spans every country).
  const countryGroups = filtered.reduce((acc, u) => {
    if (!acc[u.country]) acc[u.country] = { flag: u.flag, country: u.country, unis: [] };
    acc[u.country].unis.push(u);
    return acc;
  }, {} as Record<string, { flag: string; country: string; unis: typeof universities }>);

  const countryList = Object.values(countryGroups).sort((a, b) => a.country.localeCompare(b.country));

  // Averaged over the derivable EUR figures only: mixing GBP/CHF into one mean
  // would be meaningless, and the card that shows this is labelled in euros.
  function getAvgTuition(unis: typeof universities) {
    const values = unis
      .map(u => getUniversityCosts(u).tuition)
      .filter((t): t is NonNullable<typeof t> => t !== null && t.currency === "EUR")
      .map(t => t.max);
    if (!values.length) return null;
    return Math.round(values.reduce((s, v) => s + v, 0) / values.length);
  }

  function getTopStrengths(unis: typeof universities) {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const u of unis) {
      for (const s of u.strengths) {
        if (!seen.has(s) && out.length < 4) { seen.add(s); out.push(s); }
      }
    }
    return out;
  }

  // getBestFor now lives in utils/universityCosts so the Compare Page renders
  // exactly the same tags.

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px 80px" }}>

      {/* ── Hero ──────────────────────────────────── */}
      <div style={{ padding: "72px 0 56px", borderBottom: "1px solid var(--border)", maxWidth: 680 }}>
        <h1 style={{
          fontSize: "clamp(36px, 5vw, 60px)",
          fontWeight: 800,
          letterSpacing: "-1.2px",
          lineHeight: 1.1,
          color: "var(--text-1)",
          margin: "0 0 16px",
        }}>
          Find your university<br />in Europe.
        </h1>
        <p style={{ fontSize: 17, color: "var(--text-2)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: 520 }}>
          {`Explore tuition, cost of living and academic strengths across ${universities.length} universities.`}
        </p>

        {/* Search */}
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-3)", pointerEvents: "none" }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search by name, city or subject…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "14px 18px 14px 44px",
              borderRadius: 12,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-1)",
              fontSize: 15,
              outline: "none",
              fontFamily: "inherit",
              boxSizing: "border-box",
              transition: "border-color 0.15s",
            }}
            onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
            onBlur={e => (e.target.style.borderColor = "var(--border)")}
          />
        </div>
      </div>

      {/* ── Filters (always shown, at top) ── */}
      <div style={{ borderBottom: "1px solid var(--border)" }}>
        {/* Filter header row with toggle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0 0" }}>
          <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Filters
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            {/* List / Map toggle — only when inside a country */}
            {browsingCountry && <div style={{
              display: "flex",
              border: "1px solid var(--border)",
              borderRadius: 8,
              overflow: "hidden",
            }}>
              <button
                onClick={() => setViewMode("list")}
                style={{
                  display: "flex", alignItems: "center", gap: 5,
                  background: viewMode === "list" ? "var(--border)" : "transparent",
                  border: "none", borderRight: "1px solid var(--border)",
                  padding: "5px 12px", cursor: "pointer",
                  color: viewMode === "list" ? "var(--text-1)" : "var(--text-3)",
                  fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", fontFamily: "inherit",
                  transition: "background 0.15s, color 0.15s",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
                  <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                </svg>
                List
              </button>
              <button
                onClick={() => setViewMode("map")}
                style={{
                  display: "flex", alignItems: "center", gap: 5,
                  background: viewMode === "map" ? "var(--border)" : "transparent",
                  border: "none",
                  padding: "5px 12px", cursor: "pointer",
                  color: viewMode === "map" ? "var(--text-1)" : "var(--text-3)",
                  fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", fontFamily: "inherit",
                  transition: "background 0.15s, color 0.15s",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                  <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
                </svg>
                Map
              </button>
            </div>}

            {/* Hide/show filters */}
            <button
              onClick={() => setFiltersVisible(v => !v)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                background: "transparent", border: "1px solid var(--border)",
                borderRadius: 8, padding: "5px 12px", cursor: "pointer",
                color: "var(--text-3)", fontSize: 11, fontWeight: 600,
                letterSpacing: "0.08em", fontFamily: "inherit",
                transition: "border-color 0.15s, color 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "var(--text-1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-3)"; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {filtersVisible
                  ? <><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="18" x2="12" y2="18"/></>
                  : <><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></>
                }
              </svg>
              {filtersVisible ? "Hide filters" : "Show filters"}
            </button>
          </div>
        </div>

        {/* Collapsible filter body */}
        <div style={{
          overflow: "hidden",
          maxHeight: filtersVisible ? "400px" : "0px",
          opacity: filtersVisible ? 1 : 0,
          transition: "max-height 0.3s ease, opacity 0.25s ease",
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "20px 0 28px" }}>
            {/* Faculty row */}
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="label" style={{ marginRight: 6, flexShrink: 0 }}>Faculty</span>
                {faculties.map((f) => (
                  <button key={f.code} onClick={() => setSelectedFaculty(f.code)} className={`pill${selectedFaculty === f.code ? " active" : ""}`}>{f.name}</button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "var(--border)" }} />

            {/* Row 2: Cost + Deadline */}
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="label" style={{ marginRight: 6, flexShrink: 0 }}>Tuition / yr</span>
                {TUITION_BRACKETS.map((b) => (
                  <button key={b.value} onClick={() => setTuitionFilter(b.value)} className={`pill${tuitionFilter === b.value ? " active" : ""}`}>{b.label}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="label" style={{ marginRight: 6, flexShrink: 0 }}>Living / mo</span>
                {LIVING_BRACKETS.map((b) => (
                  <button key={b.value} onClick={() => setLivingFilter(b.value)} className={`pill${livingFilter === b.value ? " active" : ""}`}>{b.label}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="label" style={{ marginRight: 6, flexShrink: 0 }}>Deadline</span>
                {DEADLINE_BRACKETS.map((b) => (
                  <button key={b.value} onClick={() => setDeadlineFilter(b.value)} className={`pill${deadlineFilter === b.value ? " active" : ""}`}>{b.label}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Country grid (shown when no country selected) ── */}
      {!browsingCountry && (
        <div style={{ paddingTop: 40, paddingBottom: 24 }}>
          <div style={{ marginBottom: 28, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.4px", margin: "0 0 6px" }}>
                Select a country
              </h2>
              <p style={{ fontSize: 13, color: "var(--text-3)", margin: 0 }}>
                {countryView === "map" ? "Click a country on the map, or in the list" : "Click a country to browse its universities"}
              </p>
            </div>
            {/* Cards / Europe map switch */}
            <div role="group" aria-label="Show countries as" style={{ display: "flex", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
              {([
                { key: "cards", label: "Cards", icon: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></> },
                { key: "map", label: "Map", icon: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></> },
              ] as const).map((o, i) => (
                <button
                  key={o.key}
                  type="button"
                  aria-pressed={countryView === o.key}
                  onClick={() => setCountryView(o.key)}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: countryView === o.key ? "var(--border)" : "transparent",
                    border: "none", borderLeft: i === 0 ? "none" : "1px solid var(--border)",
                    padding: "7px 14px", cursor: "pointer", fontFamily: "inherit",
                    color: countryView === o.key ? "var(--text-1)" : "var(--text-3)",
                    fontSize: 12, fontWeight: 600,
                    transition: "background 0.15s, color 0.15s",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{o.icon}</svg>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          {countryView === "map" && (
            <EuropeMapPicker
              countries={countryList.map(({ country, flag, unis }) => ({ country, flag, count: unis.length, avgTuition: getAvgTuition(unis) }))}
              onSelect={(c) => { setBrowsingCountry(c); setViewMode("list"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            />
          )}
          {countryView === "cards" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, max(220px, (100% - 24px) / 3)), 1fr))", gap: 12 }}>
            {countryList.length === 0 && (
              <p style={{ fontSize: 14, color: "var(--text-3)", margin: 0, gridColumn: "1 / -1" }}>
                No universities match these filters.
              </p>
            )}
            {countryList.map(({ country, flag, unis }) => {
              const avgTuition = getAvgTuition(unis);
              const topStrengths = getTopStrengths(unis);
              return (
                <div
                  key={country}
                  onClick={() => setBrowsingCountry(country)}
                  style={{
                    background: "var(--surface)",
                    borderRadius: 14,
                    border: "1px solid var(--border)",
                    padding: "18px 20px",
                    cursor: "pointer",
                    transition: "border-color 0.2s, transform 0.15s, box-shadow 0.2s",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 18,
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = "var(--border-strong)";
                    el.style.transform = "translateY(-2px)";
                    el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = "var(--border)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {/* Flag */}
                  <div style={{ fontSize: 38, lineHeight: 1, flexShrink: 0 }}>{flag}</div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", letterSpacing: "-0.2px" }}>{country}</span>
                      <span style={{ fontSize: 12, color: "var(--text-3)" }}>{unis.length} {unis.length === 1 ? "uni" : "unis"}</span>
                    </div>
                    {avgTuition !== null && (
                      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--green)", marginBottom: 8 }}>
                        {avgTuition === 0 ? "Free tuition" : `Avg ${formatCurrency(avgTuition)}/yr`}
                      </div>
                    )}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {topStrengths.slice(0, 3).map(s => (
                        <span key={s} style={{ padding: "2px 7px", borderRadius: 4, background: "var(--chip)", border: "1px solid var(--border)", fontSize: 10, color: "var(--text-3)" }}>{s}</span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <span style={{ fontSize: 18, color: "var(--text-3)", flexShrink: 0 }}>→</span>
                </div>
              );
            })}
          </div>}
        </div>
      )}

      {/* ── Breadcrumb + results count (when country selected) ── */}
      {browsingCountry && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, padding: "24px 0 4px" }}>
          {/* Both rows wrap: on a phone the country name, the count and "Clear
              filters" do not fit on one line and used to push the page sideways. */}
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            {/* Bold back arrow button */}
            <button
              onClick={() => { setBrowsingCountry(null); setExpandedId(null); setSelectedFaculty("all"); setSearch(""); setTuitionFilter("any"); setLivingFilter("any"); setDeadlineFilter("any"); }}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 10, padding: "8px 16px", cursor: "pointer",
                color: "var(--text-1)", fontSize: 13, fontWeight: 700,
                fontFamily: "inherit", transition: "border-color 0.15s, box-shadow 0.15s",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)"; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              All countries
            </button>
            <span style={{ color: "var(--text-3)", fontSize: 14 }}>/</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.2px" }}>
              {universities.find(u => u.country === browsingCountry)?.flag} {browsingCountry}
            </span>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>— {filtered.length} {filtered.length === 1 ? "university" : "universities"}</span>
          </div>
          <button
            onClick={() => { setSelectedFaculty("all"); setSearch(""); setTuitionFilter("any"); setLivingFilter("any"); setDeadlineFilter("any"); }}
            style={{ fontSize: 12, color: "var(--text-3)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit", transition: "color 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-1)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
          >
            Clear filters
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>
      )}

      {/* ── Map view (only when country selected) ── */}
      {browsingCountry && viewMode === "map" && (
        <div style={{ paddingTop: 32 }}>
          <UniversityMap universities={filtered} />
        </div>
      )}

      {/* ── Grid / List view (only when country selected) ── */}
      {browsingCountry && viewMode === "list" && (
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
        gap: 24,
        paddingTop: 40,
      }}>
        {filtered.map((uni) => {
          const isExpanded = expandedId === uni.id;
          const meta = universityMeta[uni.id];
          const costs = getUniversityCosts(uni);

          return (
            <div
              key={uni.id}
              className={isExpanded ? "uni-card-expanded" : undefined}
              style={{
                background: "var(--surface)",
                borderRadius: 18,
                border: `1px solid ${isExpanded ? "var(--border-strong)" : "var(--border)"}`,
                display: "flex",
                // Expanded: row from 768px, column below (.uni-card-expanded in globals.css)
                flexDirection: isExpanded ? undefined : "column",
                overflow: "hidden",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease, grid-column 0.2s ease",
                boxShadow: isExpanded ? "0 32px 80px rgba(0,0,0,0.6)" : "none",
                gridColumn: isExpanded ? "1 / -1" : "auto",
                cursor: isExpanded ? "default" : "pointer",
              }}
              onClick={() => { if (!isExpanded) setExpandedId(uni.id); }}
              onMouseEnter={e => {
                if (!isExpanded) {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "var(--border-strong)";
                  el.style.transform = "translateY(-3px)";
                  el.style.boxShadow = "0 24px 64px rgba(0,0,0,0.5)";
                }
              }}
              onMouseLeave={e => {
                if (!isExpanded) {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "var(--border)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }
              }}
            >
              {/* ── COLLAPSED VIEW ── */}
              {!isExpanded && (
                <>
                  {/* Card top — identity */}
                  <div style={{ padding: "28px 28px 0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span style={{ fontSize: 32, lineHeight: 1 }}>{uni.flag}</span>
                        <div>
                          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text-1)", letterSpacing: "-0.3px", lineHeight: 1.25 }}>
                            {uni.name}
                          </h2>
                          <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 3 }}>
                            {uni.city} · {uni.country}
                          </div>
                        </div>
                      </div>
                      {uni.ranking && (
                        <div style={{ padding: "4px 10px", borderRadius: 7, background: "var(--accent-dim)", border: "1px solid var(--accent-border)", fontSize: 11, fontWeight: 600, color: "var(--accent)", whiteSpace: "nowrap", flexShrink: 0 }}>
                          {uni.ranking}
                        </div>
                      )}
                    </div>

                    <p style={{ margin: "0 0 24px", fontSize: 14, color: "var(--text-2)", lineHeight: 1.75, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {uni.description}
                    </p>

                    {/* Stats row */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
                      <div style={{ background: "var(--panel)", borderRadius: 10, padding: "12px 14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-3)", marginBottom: 5 }}>Tuition / yr</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "var(--green)", letterSpacing: "-0.2px" }}>
                          {formatMoney(costs.tuition)}
                        </div>
                      </div>
                      <div style={{ background: "var(--panel)", borderRadius: 10, padding: "12px 14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-3)", marginBottom: 5 }}>Living / mo</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)", letterSpacing: "-0.2px" }}>
                          {formatMoney(costs.living)}
                        </div>
                      </div>
                      <div style={{ background: "var(--panel)", borderRadius: 10, padding: "12px 14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-3)", marginBottom: 5 }}>Deadline</div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(251,191,36,0.9)", letterSpacing: "-0.1px", lineHeight: 1.3 }}>
                          {meta ? (meta.applicationDeadlineMonth === null ? "Rolling" : meta.applicationDeadline) : "—"}
                        </div>
                        {meta && meta.applicationDeadlineMonth !== null && (
                          <div style={{ marginTop: 6 }}><DeadlineCountdown deadline={meta.applicationDeadline} compact /></div>
                        )}
                      </div>
                    </div>

                    <div style={{ marginBottom: 20 }}>
                      <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: 6, border: "1px solid var(--border)", fontSize: 12, color: "var(--text-2)", background: "var(--chip)" }}>
                        {uni.teaching}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                      {uni.strengths.slice(0, 4).map((s) => (
                        <span key={s} style={{ padding: "3px 10px", borderRadius: 6, background: "var(--chip)", border: "1px solid var(--border)", fontSize: 12, color: "var(--text-3)" }}>{s}</span>
                      ))}
                      {uni.strengths.length > 4 && <span style={{ fontSize: 12, color: "var(--text-3)", alignSelf: "center" }}>+{uni.strengths.length - 4}</span>}
                    </div>
                  </div>

                  <div style={{ padding: "0 28px 20px", display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {uni.languages.map((l) => (
                      <span key={l} style={{ padding: "3px 9px", borderRadius: 6, background: "var(--accent-dim)", border: "1px solid var(--accent-border)", fontSize: 12, color: "var(--accent)", fontWeight: 500 }}>{l}</span>
                    ))}
                  </div>

                  <div style={{ padding: "14px 28px 20px", borderTop: "1px solid var(--border)", marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, color: "var(--text-3)" }}>Click to expand</span>
                    <span style={{ fontSize: 18, color: "var(--text-3)" }}>↓</span>
                  </div>
                </>
              )}

              {/* ── EXPANDED VIEW ── */}
              {isExpanded && (
                <>
                  {/* Left column */}
                  <div className="uni-card-left" style={{ padding: "36px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
                    {/* Header */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16, justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span style={{ fontSize: 40, lineHeight: 1 }}>{uni.flag}</span>
                        <div>
                          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.5px", lineHeight: 1.2 }}>
                            <Link href={`/universities/${uni.id}`}
                              onClick={e => e.stopPropagation()}
                              style={{ color: "inherit", textDecoration: "none" }}
                              onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
                              onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
                            >{uni.name}</Link>
                          </h2>
                          <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>{uni.city} · {uni.country}</div>
                        </div>
                      </div>
                      <button
                        onClick={e => { e.stopPropagation(); setExpandedId(null); }}
                        style={{ background: "var(--chip-strong)", border: "1px solid var(--border)", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-2)", flexShrink: 0, transition: "background 0.15s" }}
                        onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
                        onMouseLeave={e => (e.currentTarget.style.background = "var(--chip-strong)")}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>

                    {uni.ranking && (
                      <div style={{ display: "inline-flex" }}>
                        <div style={{ padding: "4px 12px", borderRadius: 7, background: "var(--accent-dim)", border: "1px solid var(--accent-border)", fontSize: 12, fontWeight: 600, color: "var(--accent)" }}>{uni.ranking}</div>
                      </div>
                    )}

                    {/* Stats */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                      <div style={{ background: "var(--panel)", borderRadius: 10, padding: "14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-3)", marginBottom: 6 }}>Tuition / yr</div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: "var(--green)" }}>
                          {formatMoney(costs.tuition)}
                        </div>
                      </div>
                      <div style={{ background: "var(--panel)", borderRadius: 10, padding: "14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-3)", marginBottom: 6 }}>Living / mo</div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text-1)" }}>
                          {formatMoney(costs.living)}
                        </div>
                      </div>
                      <div style={{ background: "var(--panel)", borderRadius: 10, padding: "14px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-3)", marginBottom: 6 }}>Deadline</div>
                        <div style={{ fontSize: 12, fontWeight: 800, color: "rgba(251,191,36,0.9)", lineHeight: 1.3 }}>
                          {meta ? (meta.applicationDeadlineMonth === null ? "Rolling" : meta.applicationDeadline) : "—"}
                        </div>
                        {meta && meta.applicationDeadlineMonth !== null && (
                          <div style={{ marginTop: 6 }}><DeadlineCountdown deadline={meta.applicationDeadline} compact /></div>
                        )}
                      </div>
                    </div>

                    {/* Teaching */}
                    <div>
                      <span style={{ display: "inline-block", padding: "5px 12px", borderRadius: 6, border: "1px solid var(--border)", fontSize: 12, color: "var(--text-2)", background: "var(--chip)" }}>
                        {uni.teaching}
                      </span>
                    </div>

                    {/* Languages */}
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {uni.languages.map((l) => (
                        <span key={l} style={{ padding: "4px 10px", borderRadius: 6, background: "var(--accent-dim)", border: "1px solid var(--accent-border)", fontSize: 12, color: "var(--accent)", fontWeight: 500 }}>{l}</span>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto", paddingTop: 8 }}>
                      <a href={uni.website} target="_blank" rel="noopener noreferrer"
                        style={{ padding: "11px 18px", borderRadius: 10, border: "1px solid var(--border)", color: "var(--text-2)", fontSize: 13, fontWeight: 500, textDecoration: "none", transition: "border-color 0.15s, color 0.15s" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-strong)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-1)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-2)"; }}
                      >Official site</a>
                      <Link href={`/universities/${uni.id}`}
                        onClick={e => e.stopPropagation()}
                        style={{ padding: "11px 18px", borderRadius: 10, border: "1px solid var(--border)", color: "var(--text-2)", fontSize: 13, fontWeight: 500, textDecoration: "none", transition: "border-color 0.15s, color 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "var(--text-1)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
                      >View full profile</Link>
                      <Link href={`/universities/${uni.id}/apply`}
                        onClick={e => e.stopPropagation()}
                        style={{ flex: 1, padding: "11px 18px", borderRadius: 10, background: "var(--text-1)", color: "var(--bg)", fontSize: 13, fontWeight: 700, textDecoration: "none", textAlign: "center", transition: "opacity 0.15s", display: "block" }}
                        onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
                        onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                      >Apply guide →</Link>
                    </div>
                  </div>

                  {/* Right column */}
                  <div className="uni-card-right" style={{ padding: "36px 36px", display: "flex", flexDirection: "column", gap: 28 }}>

                    {/* About */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 12 }}>About</div>
                      <p style={{ fontSize: 15, color: "var(--text-2)", lineHeight: 1.8, margin: 0 }}>{uni.description}</p>
                      {uni.cityVibe && <p style={{ fontSize: 13, color: "var(--text-3)", lineHeight: 1.7, margin: "10px 0 0", fontStyle: "italic" }}>{uni.cityVibe}</p>}
                    </div>

                    {/* Best for */}
                    {(() => { const tags = getBestFor(uni, meta, costs); return tags.length > 0 ? (
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 12 }}>Best for</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {tags.map(t => (
                            <span key={t} style={{ padding: "5px 12px", borderRadius: 8, background: "rgba(201,163,92,0.1)", border: "1px solid rgba(201,163,92,0.25)", fontSize: 13, color: "var(--accent)", fontWeight: 500 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    ) : null; })()}

                    {/* For parents — cost breakdown */}
                    {(
                      <div style={{ background: "var(--panel)", borderRadius: 14, padding: "20px", border: "1px solid var(--border)" }}>
                        <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 16 }}>For parents — annual cost estimate</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                          <div>
                            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>Tuition / year</div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--green)" }}>
                              {formatMoney(costs.tuition)}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>Living / month</div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>{formatMoney(costs.living)}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>Est. total / year</div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>
                              {formatMoney(costs.total)}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>Scholarships</div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: meta?.scholarships ? "var(--green)" : "var(--text-3)" }}>
                              {meta ? (meta.scholarships ? "Available" : "None listed") : "—"}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Requirements */}
                    {meta && (
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 12 }}>What you need to apply</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          {meta.requirements.map((req) => (
                            <div key={req} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, background: "var(--chip)", borderRadius: 8, padding: "10px 12px", border: "1px solid var(--border)" }}>
                              <span style={{ color: "var(--green)", flexShrink: 0, fontSize: 14, marginTop: 1 }}>✓</span>
                              {req}
                            </div>
                          ))}
                        </div>
                        <div style={{ marginTop: 10, fontSize: 12, color: "var(--text-3)", lineHeight: 1.6 }}>
                          <a href={meta.diplomaLink} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>Diploma requirements for your country →</a>
                          <div>Checked on the official pages on {meta.checkedOn}</div>
                        </div>
                      </div>
                    )}

                    {/* Available programmes */}
                    {uni.bachelors.length > 0 && (
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 12 }}>
                          Available programmes ({uni.bachelors.length})
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          {uni.bachelors.map(b => (
                            <Link key={b.id} href={`/universities/${uni.id}/${b.id}`}
                              onClick={e => e.stopPropagation()}
                              style={{ display: "block", textDecoration: "none", borderRadius: 10, border: "1px solid var(--border)", padding: "14px 16px", background: "rgba(255,255,255,0.02)", transition: "border-color 0.15s" }}
                              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--border-strong)")}
                              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
                            >
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                                <div>
                                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", marginBottom: 4 }}>{b.name}</div>
                                  <div style={{ display: "flex", gap: 8 }}>
                                    <span style={{ fontSize: 11, color: "var(--text-3)" }}>{b.duration}</span>
                                    <span style={{ fontSize: 11, color: "var(--text-3)" }}>·</span>
                                    <span style={{ fontSize: 11, color: "var(--accent)" }}>{b.language}</span>
                                  </div>
                                </div>
                                <span style={{ fontSize: 12, color: "var(--text-3)", whiteSpace: "nowrap", flexShrink: 0 }}>Curriculum →</span>
                              </div>
                              {b.description && (
                                <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.6, margin: "10px 0 0" }}>
                                  {b.description.length > 180 ? b.description.slice(0, 180) + "…" : b.description}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Academic strengths */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-3)", marginBottom: 12 }}>Academic strengths</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {uni.strengths.map((s) => (
                          <span key={s} style={{ padding: "5px 12px", borderRadius: 8, background: "var(--chip)", border: "1px solid var(--border)", fontSize: 13, color: "var(--text-2)" }}>{s}</span>
                        ))}
                      </div>
                    </div>

                    {/* Ask AI */}
                    <div style={{ marginTop: "auto", paddingTop: 8 }}>
                      <Link
                        href={`/chat?q=Tell me more about ${encodeURIComponent(uni.name)}, including what it's like to study there, the application process, and living costs`}
                        onClick={e => e.stopPropagation()}
                        style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 20px", borderRadius: 12, background: "var(--text-1)", color: "var(--bg)", fontSize: 13, fontWeight: 700, textDecoration: "none", transition: "opacity 0.15s" }}
                        onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
                        onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                        Ask AI about {uni.name} →
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      )}

      {/* Empty state — only in list mode with country selected */}
      {browsingCountry && viewMode === "list" && filtered.length === 0 && (
        <div style={{ padding: "80px 0", textAlign: "center", border: "1px dashed var(--border)", borderRadius: 20, marginTop: 40 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16, color: "var(--text-3)" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
          <p style={{ fontSize: 15, color: "var(--text-3)", marginBottom: 20 }}>No universities match your filters.</p>
          <Link href="/chat" className="btn-primary" style={{ fontSize: 13 }}>Ask AI assistant</Link>
        </div>
      )}

      {/* ── Right nav toolbar ─────────────────────── */}
      {/* Placement (right edge from 768px, bottom bar below) is in globals.css: .uni-toolbar */}
      <div className="uni-toolbar" style={{
        position: "fixed",
        zIndex: 100,
        display: "flex",
        gap: 2,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
      }}>
        {NAV_ITEMS.map(({ label, href, icon, color }) => {
          // Deep-link into the expanded university when one is open, so
          // "Apply Guide" and "AI Chat" don't just drop you back into a
          // generic picker/chat you'd have to re-select the same uni in.
          let effectiveHref = href;
          if (expandedUni && label === "Apply Guide") {
            effectiveHref = `/universities/${expandedUni.id}/apply`;
          } else if (expandedUni && label === "AI Chat") {
            effectiveHref = `/chat?q=${encodeURIComponent(
              `Tell me more about ${expandedUni.name}, including what it's like to study there, the application process, and living costs`
            )}`;
          }
          const active = pathname === href;
          // Darkened text color for the solid/active state so it stays
          // readable against each item's own bright background.
          const darkText = `rgb(${color.split(",").map(n => Math.round(Number(n) * 0.18)).join(",")})`;
          return (
            <Link
              key={href}
              href={effectiveHref}
              title={label}
              className="uni-toolbar-link"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                borderRadius: 12,
                textDecoration: "none",
                color: active ? darkText : `rgb(${color})`,
                background: active ? `rgb(${color})` : `rgba(${color},0.12)`,
                border: `1px solid rgba(${color},0.28)`,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transition: "background 0.15s, color 0.15s",
              }}
              onMouseEnter={e => {
                if (active) return;
                e.currentTarget.style.background = `rgb(${color})`;
                e.currentTarget.style.color = darkText;
              }}
              onMouseLeave={e => {
                if (active) return;
                e.currentTarget.style.background = `rgba(${color},0.12)`;
                e.currentTarget.style.color = `rgb(${color})`;
              }}
            >
              {icon}
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
