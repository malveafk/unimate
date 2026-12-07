"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { listUniversities, type University } from "../../utils/universities";
import {
  fields,
  fieldById,
  fieldForProgramme,
  reportedOutcomeFor,
  ENTRY_LABEL,
  type Entry,
  type Field,
  type ReportedOutcome,
} from "../data/careerOutcomes";

/* ─── Colours ───────────────────────────────────── */
// Every field gets its own colour ("r,g,b"), used for its picker tile, its
// heading, the employer chips and the career-path steps, so switching field
// visibly changes the page. Unknown ids fall back to the site's gold.
const FIELD_RGB: Record<string, string> = {
  economics: "96,165,250",    // blue
  business: "201,163,92",     // gold
  quant: "34,211,238",        // cyan
  computing: "167,139,250",   // violet
  engineering: "251,146,60",  // orange
  law: "248,113,113",         // red
  medicine: "52,211,153",     // green
  psychology: "244,114,182",  // pink
  politics: "129,140,248",    // indigo
  society: "251,191,36",      // amber
  sciences: "163,230,53",     // lime
};
const rgbFor = (fieldId: string) => FIELD_RGB[fieldId] ?? "201,163,92";
const rgba = (rgb: string, a: number) => `rgba(${rgb},${a})`;

// Headline gradient: gold → pink → blue, the site's accent colours.
const HEADLINE_GRADIENT = "linear-gradient(90deg, rgb(201,163,92) 0%, rgb(244,114,182) 50%, rgb(96,165,250) 100%)";

/* ─── Shared styles ─────────────────────────────── */
const MONO: React.CSSProperties = {
  fontSize: 10,
  fontFamily: "var(--font-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  color: "var(--text-3)",
};

const CARD: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 14,
};

const SELECT: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  padding: "10px 36px 10px 14px",
  fontSize: 14,
  fontFamily: "inherit",
  color: "var(--text-1)",
  outline: "none",
  cursor: "pointer",
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23888' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 12px center",
  width: "100%",
};

const ENTRY_RGB: Record<Entry, string> = {
  bachelor: "52,211,153",   // green: you can start straight away
  master: "201,163,92",     // gold
  licence: "147,165,255",   // periwinkle
};

/* ─── Motion ────────────────────────────────────── */
// Sections slide up gently the first time they scroll into view. Turned off
// for people who ask their system for reduced motion.
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ kicker, title, note, rgb }: { kicker: string; title: string; note?: string; rgb: string }) {
  return (
    <div style={{ margin: "60px 0 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span aria-hidden style={{ width: 22, height: 3, borderRadius: 2, background: `rgb(${rgb})` }} />
        <span style={{ ...MONO, color: `rgb(${rgb})` }}>{kicker}</span>
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", color: "var(--text-1)", margin: 0 }}>{title}</h2>
      {note && <p style={{ fontSize: 13.5, color: "var(--text-2)", margin: "8px 0 0", lineHeight: 1.6, maxWidth: 720 }}>{note}</p>}
    </div>
  );
}

function Chip({ children, rgb }: { children: React.ReactNode; rgb?: string }) {
  return (
    <span style={{
      padding: "5px 11px", borderRadius: 999, fontSize: 12.5,
      background: rgb ? rgba(rgb, 0.1) : "var(--chip)",
      border: `1px solid ${rgb ? rgba(rgb, 0.28) : "var(--border)"}`,
      color: rgb ? "var(--text-1)" : "var(--text-2)",
    }}>
      {children}
    </span>
  );
}

/* ─── Programme picked from the catalogue ───────── */
type Picked = { uni: University; bachelorId: string; bachelorName: string };

type CatalogueEntry = { uni: University; bachelorId: string; name: string; field: Field; reported: boolean };

/* ─── Reported outcomes card ────────────────────── */
function ReportedCard({ outcome, picked }: { outcome: ReportedOutcome; picked: Picked }) {
  const g = "52,211,153";
  return (
    <div style={{
      ...CARD, padding: "28px 28px 24px", borderColor: rgba(g, 0.35),
      background: `linear-gradient(160deg, ${rgba(g, 0.1)} 0%, var(--surface) 55%)`,
      boxShadow: `0 18px 50px ${rgba(g, 0.08)}`,
    }}>
      <div style={{ ...MONO, color: "var(--green)", marginBottom: 8 }}>✓ Reported by the source · checked {outcome.checkedOn}</div>
      <h3 style={{ fontSize: 21, fontWeight: 800, color: "var(--text-1)", margin: "0 0 8px", letterSpacing: "-0.3px" }}>
        Published graduate outcomes · {picked.uni.name}
      </h3>
      {/* The population line says exactly who was measured: the programme, a
          whole department, or the faculty's master's graduates. */}
      <p style={{ fontSize: 13.5, color: "var(--text-1)", margin: "0 0 22px", lineHeight: 1.6 }}>
        <span style={{ color: "var(--text-3)" }}>Who was measured: </span>{outcome.population}
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 10, marginBottom: 24 }}>
        {outcome.figures.map((f) => (
          <div key={f.label} style={{ background: rgba(g, 0.07), border: `1px solid ${rgba(g, 0.2)}`, borderRadius: 12, padding: "16px 16px 14px" }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: "var(--green)", letterSpacing: "-0.8px", lineHeight: 1.1 }}>{f.value}</div>
            <div style={{ fontSize: 12.5, color: "var(--text-2)", marginTop: 6, lineHeight: 1.45 }}>{f.label}</div>
          </div>
        ))}
      </div>

      {outcome.sectors && (
        <div style={{ marginBottom: 22 }}>
          <div style={{ ...MONO, marginBottom: 12 }}>Sectors</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {outcome.sectors.map((s) => (
              <div key={s.name} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 56px", gap: 12, alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 13, color: "var(--text-1)", marginBottom: 5 }}>{s.name}</div>
                  <div style={{ height: 7, borderRadius: 4, background: "var(--chip-strong)", overflow: "hidden" }}>
                    <div style={{ width: s.share, height: "100%", background: "linear-gradient(90deg, rgb(52,211,153), rgb(34,211,238))", borderRadius: 4 }} />
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-1)", textAlign: "right" }}>{s.share}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {outcome.roles && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ ...MONO, marginBottom: 10 }}>Job titles</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{outcome.roles.map((r) => <Chip key={r} rgb={g}>{r}</Chip>)}</div>
        </div>
      )}

      {outcome.employers && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ ...MONO, marginBottom: 10 }}>Top employers, most frequent first</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{outcome.employers.map((e) => <Chip key={e} rgb={g}>{e}</Chip>)}</div>
        </div>
      )}

      {outcome.caveat && (
        <p style={{ fontSize: 12.5, color: "var(--text-3)", margin: "0 0 10px", lineHeight: 1.6 }}>{outcome.caveat}</p>
      )}
      <a href={outcome.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, color: "var(--green)", textDecoration: "none" }}>
        Source: {outcome.source} ↗
      </a>
    </div>
  );
}

/* ─── Field detail ──────────────────────────────── */
function RoleCard({ title, what, entry }: { title: string; what: string; entry: Entry }) {
  const c = ENTRY_RGB[entry];
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...CARD, padding: "20px 18px 16px", display: "flex", flexDirection: "column", gap: 8,
        position: "relative", overflow: "hidden", height: "100%", boxSizing: "border-box",
        borderColor: hover ? rgba(c, 0.45) : "var(--border)",
        transform: hover ? "translateY(-3px)" : "none",
        boxShadow: hover ? `0 14px 36px ${rgba(c, 0.14)}` : "none",
        transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <span aria-hidden style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, rgb(${c}), ${rgba(c, 0.2)})` }} />
      <div style={{ fontSize: 15.5, fontWeight: 700, color: "var(--text-1)", letterSpacing: "-0.2px" }}>{title}</div>
      <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.55, flex: 1 }}>{what}</div>
      <span style={{ alignSelf: "flex-start", fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999, color: `rgb(${c})`, background: rgba(c, 0.12), border: `1px solid ${rgba(c, 0.32)}` }}>
        {ENTRY_LABEL[entry]}
      </span>
    </div>
  );
}

function FieldDetail({ field, rgb }: { field: Field; rgb: string }) {
  return (
    <>
      <SectionTitle rgb={rgb} kicker="Roles" title="What graduates actually do" note="The jobs graduates of this field hold, and what each one realistically requires beyond the bachelor." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))", gap: 12 }}>
        {field.roles.map((r, i) => (
          <Reveal key={r.title} delay={Math.min(i, 6) * 0.05}>
            <RoleCard title={r.title} what={r.what} entry={r.entry} />
          </Reveal>
        ))}
      </div>

      <SectionTitle rgb={rgb} kicker="Employers" title="Who hires them" note="Examples of organisations that recruit graduates of this field across Europe, grouped by sector. They are not a claim about any single university." />
      <Reveal>
        <div style={{ ...CARD, overflow: "hidden" }}>
          {field.employers.map((g, i) => (
            <div key={g.sector} style={{ padding: "16px 20px", borderBottom: i === field.employers.length - 1 ? "none" : "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: "10px 20px", alignItems: "baseline" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, fontWeight: 700, color: "var(--text-1)", minWidth: "min(220px, 100%)", flex: "0 0 auto" }}>
                <span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", background: `rgb(${rgb})`, boxShadow: `0 0 10px ${rgba(rgb, 0.6)}`, flexShrink: 0 }} />
                {g.sector}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, flex: 1, minWidth: 0 }}>
                {g.examples.map((e) => <Chip key={e} rgb={rgb}>{e}</Chip>)}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <SectionTitle rgb={rgb} kicker="Careers" title="Realistic career paths" note="Typical progressions from first job to senior level. Timing varies with country, employer and performance." />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {field.paths.map((p, pi) => (
          <Reveal key={p.name} delay={Math.min(pi, 4) * 0.06}>
            <div style={{ ...CARD, padding: "18px 20px", borderLeft: `3px solid rgb(${rgb})` }}>
              <div style={{ ...MONO, color: `rgb(${rgb})`, marginBottom: 12 }}>{p.name}</div>
              <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                {p.stages.map((s, i) => {
                  const last = i === p.stages.length - 1;
                  // Each step a little stronger than the one before: the path
                  // literally "levels up" towards the senior role.
                  const strength = p.stages.length > 1 ? i / (p.stages.length - 1) : 1;
                  return (
                    <li key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{
                        fontSize: 13, padding: "6px 13px", borderRadius: 999, fontWeight: last ? 700 : 500,
                        background: last ? `rgb(${rgb})` : rgba(rgb, 0.06 + strength * 0.16),
                        border: `1px solid ${last ? `rgb(${rgb})` : rgba(rgb, 0.2 + strength * 0.25)}`,
                        color: last ? "#0a0a0a" : "var(--text-1)",
                        boxShadow: last ? `0 6px 22px ${rgba(rgb, 0.35)}` : "none",
                      }}>{last ? `★ ${s}` : s}</span>
                      {!last && <span aria-hidden style={{ color: `rgb(${rgb})`, fontWeight: 700 }}>→</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>

      <SectionTitle rgb="251,191,36" kicker="Reality check" title="What to know before you choose" />
      <Reveal>
        <div style={{ ...CARD, padding: "8px 20px", borderColor: rgba("251,191,36", 0.25), background: `linear-gradient(160deg, ${rgba("251,191,36", 0.06)} 0%, var(--surface) 60%)` }}>
          {field.realityCheck.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "13px 0", borderBottom: i === field.realityCheck.length - 1 ? "none" : "1px solid var(--border)" }}>
              <span aria-hidden style={{
                width: 22, height: 22, borderRadius: "50%", flexShrink: 0, marginTop: 1,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: rgba("251,191,36", 0.15), border: `1px solid ${rgba("251,191,36", 0.4)}`,
                color: "rgb(251,191,36)", fontWeight: 800, fontSize: 12,
              }}>!</span>
              <span style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.6 }}>{r}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </>
  );
}

/* ─── Field tile (picker) ───────────────────────── */
function FieldTile({ f, active, count, onPick }: { f: Field; active: boolean; count: number; onPick: () => void }) {
  const rgb = rgbFor(f.id);
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onPick}
      aria-pressed={active}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        textAlign: "left", fontFamily: "inherit", cursor: "pointer",
        padding: "14px 14px 12px", borderRadius: 12, position: "relative", overflow: "hidden",
        background: active ? `linear-gradient(150deg, ${rgba(rgb, 0.22)} 0%, ${rgba(rgb, 0.06)} 100%)` : hover ? rgba(rgb, 0.06) : "var(--surface)",
        border: `1px solid ${active ? rgba(rgb, 0.6) : hover ? rgba(rgb, 0.35) : "var(--border)"}`,
        boxShadow: active ? `0 10px 30px ${rgba(rgb, 0.2)}` : "none",
        transform: hover && !active ? "translateY(-2px)" : "none",
        transition: "border-color 0.15s, background 0.15s, transform 0.15s, box-shadow 0.15s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span aria-hidden style={{ width: 9, height: 9, borderRadius: "50%", background: `rgb(${rgb})`, boxShadow: active ? `0 0 12px rgb(${rgb})` : "none", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontWeight: 700, color: active ? `rgb(${rgb})` : "var(--text-1)" }}>{f.name}</span>
      </div>
      <div style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.45 }}>{f.short}</div>
      <div style={{ fontSize: 11, color: active ? `rgb(${rgb})` : "var(--text-3)", marginTop: 8, fontWeight: active ? 600 : 400 }}>
        {count} programme{count === 1 ? "" : "s"} on 4UNI
      </div>
    </button>
  );
}

/* ─── Page ──────────────────────────────────────── */
export default function CareersPage() {
  // The catalogue is a static module: no request, so the lists are filled on
  // the first paint. Memoised because listUniversities() returns a new array on
  // every call, and the memos that depend on it would otherwise never hold.
  const universities = useMemo(() => listUniversities(), []);
  // False until the deep link below has been read from the address bar.
  const [linkRead, setLinkRead] = useState(false);
  const [fieldId, setFieldId] = useState<string>(fields[0].id);
  const [uniId, setUniId] = useState("");
  const [bachelorId, setBachelorId] = useState("");

  // Deep links: /careers?field=law or /careers?uni=maastricht&programme=psychology
  // (the programme page links here). Read in an effect, not while rendering:
  // the page is built ahead of time, so its first render cannot know the query
  // string, and one more render after it is the only way to apply the link.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- see the comment above */
    const p = new URLSearchParams(window.location.search);
    const f = p.get("field");
    if (f && fieldById[f]) setFieldId(f);
    const u = p.get("uni");
    if (u) {
      setUniId(u);
      setBachelorId(p.get("programme") ?? "");
    }
    setLinkRead(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const catalogue: CatalogueEntry[] = useMemo(
    () =>
      universities.flatMap((uni) =>
        uni.bachelors.map((b) => ({
          uni,
          bachelorId: b.id,
          name: b.name,
          field: fieldForProgramme(uni.id, b.id, b.name),
          reported: !!reportedOutcomeFor(uni.id, b.id),
        }))
      ),
    [universities]
  );

  const uni = universities.find((u) => u.id === uniId) ?? null;
  const bachelor = uni?.bachelors.find((b) => b.id === bachelorId) ?? null;
  const picked: Picked | null = uni && bachelor ? { uni, bachelorId: bachelor.id, bachelorName: bachelor.name } : null;

  // A picked programme decides the field; otherwise the field chip does.
  const field = picked ? fieldForProgramme(picked.uni.id, picked.bachelorId, picked.bachelorName) : fieldById[fieldId];
  const rgb = rgbFor(field.id);
  const reported = picked ? reportedOutcomeFor(picked.uni.id, picked.bachelorId) : undefined;
  const inField = catalogue.filter((c) => c.field.id === field.id);

  // Keep the URL shareable without triggering a navigation.
  // Waits until the deep link has been read, otherwise it would overwrite it
  // with the default field first.
  useEffect(() => {
    if (!linkRead) return;
    const p = new URLSearchParams();
    if (picked) {
      p.set("uni", picked.uni.id);
      p.set("programme", picked.bachelorId);
    } else {
      p.set("field", fieldId);
    }
    window.history.replaceState(null, "", `/careers?${p.toString()}`);
  }, [linkRead, picked?.uni.id, picked?.bachelorId, fieldId]); // eslint-disable-line react-hooks/exhaustive-deps

  const universitiesByCountry = useMemo(() => {
    const groups: Record<string, University[]> = {};
    for (const u of universities) (groups[u.country] ??= []).push(u);
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [universities]);

  const pickField = (id: string) => {
    setFieldId(id);
    setUniId("");
    setBachelorId("");
  };

  const pickProgramme = (u: string, b: string) => {
    setUniId(u);
    setBachelorId(b);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px) 96px" }}>
      {/* ── Header ──────────────────────────────── */}
      <div style={{ position: "relative", padding: "72px 0 44px", borderBottom: "1px solid var(--border)" }}>
        {/* Soft coloured glows behind the headline. Clipped by their own box so
            they never widen the page on phones. */}
        <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: 10, left: "-6%", width: 340, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,163,92,0.20), transparent 70%)", filter: "blur(10px)" }} />
          <div style={{ position: "absolute", top: 40, left: "38%", width: 320, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(244,114,182,0.14), transparent 70%)", filter: "blur(10px)" }} />
          <div style={{ position: "absolute", top: 0, right: "-4%", width: 320, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(96,165,250,0.16), transparent 70%)", filter: "blur(10px)" }} />
        </div>
        <div style={{ position: "relative" }}>
          <span style={{
            display: "inline-block", ...MONO, color: "#0a0a0a", fontWeight: 700,
            background: HEADLINE_GRADIENT, padding: "5px 11px", borderRadius: 999, marginBottom: 18,
          }}>
            Career outcomes
          </span>
          <h1 style={{ fontSize: "clamp(34px, 4.6vw, 60px)", fontWeight: 800, letterSpacing: "-1.2px", color: "var(--text-1)", margin: "0 0 14px", lineHeight: 1.04 }}>
            Where does this degree{" "}
            <span style={{ background: HEADLINE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
              take you?
            </span>
          </h1>
          <p style={{ fontSize: 16.5, color: "var(--text-2)", margin: 0, maxWidth: 680, lineHeight: 1.6 }}>
            Choosing a university is choosing a career. Pick a field or a specific programme to see the roles graduates hold, the employers that hire them and the careers they can realistically build.
          </p>
        </div>
      </div>

      {/* ── Pickers ─────────────────────────────── */}
      <div style={{ padding: "32px 0 8px" }}>
        <div style={{ ...MONO, marginBottom: 12 }}>Start from a field</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(160px, 45%), 1fr))", gap: 10 }}>
          {fields.map((f) => (
            <FieldTile
              key={f.id}
              f={f}
              active={f.id === field.id}
              count={catalogue.filter((c) => c.field.id === f.id).length}
              onPick={() => pickField(f.id)}
            />
          ))}
        </div>

        <div style={{ ...MONO, margin: "28px 0 12px" }}>Or a specific programme</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 10 }}>
          <select
            aria-label="University"
            value={uniId}
            onChange={(e) => { setUniId(e.target.value); setBachelorId(""); }}
            style={{ ...SELECT, color: uniId ? "var(--text-1)" : "var(--text-3)" }}
          >
            <option value="">Choose a university</option>
            {universitiesByCountry.map(([country, list]) => (
              <optgroup key={country} label={country}>
                {list.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </optgroup>
            ))}
          </select>
          <select
            aria-label="Programme"
            value={bachelorId}
            onChange={(e) => setBachelorId(e.target.value)}
            disabled={!uni}
            style={{ ...SELECT, color: bachelorId ? "var(--text-1)" : "var(--text-3)", opacity: uni ? 1 : 0.4, cursor: uni ? "pointer" : "not-allowed" }}
          >
            <option value="">Choose a programme</option>
            {uni?.bachelors.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>

      {/* ── Selected field / programme ──────────── */}
      {/* Keyed on the field so the whole block re-animates when it changes. */}
      <div key={`${field.id}/${picked?.uni.id ?? ""}/${picked?.bachelorId ?? ""}`} style={{ marginTop: 40, paddingTop: 40, borderTop: "1px solid var(--border)" }}>
        <Reveal>
          {picked && (
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 18 }}>{picked.uni.flag}</span>
              <span style={{ fontSize: 14, color: "var(--text-2)" }}>{picked.uni.name} · {picked.bachelorName}</span>
              <Link href={`/universities/${picked.uni.id}/${picked.bachelorId}`} style={{ fontSize: 12.5, color: `rgb(${rgb})`, textDecoration: "none", fontWeight: 600 }}>Programme page →</Link>
            </div>
          )}
          <div style={{
            position: "relative", overflow: "hidden", borderRadius: 18, padding: "26px 26px 24px", marginBottom: 28,
            border: `1px solid ${rgba(rgb, 0.35)}`,
            background: `linear-gradient(135deg, ${rgba(rgb, 0.18)} 0%, ${rgba(rgb, 0.04)} 55%, transparent 100%)`,
          }}>
            <div style={{ ...MONO, color: `rgb(${rgb})`, marginBottom: 8 }}>Field</div>
            <h2 style={{ fontSize: "clamp(28px, 3.4vw, 40px)", fontWeight: 800, letterSpacing: "-0.9px", color: "var(--text-1)", margin: "0 0 10px" }}>{field.name}</h2>
            <p style={{ fontSize: 15.5, color: "var(--text-2)", margin: 0, maxWidth: 760, lineHeight: 1.7 }}>{field.summary}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
              {[
                `${field.roles.length} roles`,
                `${field.employers.length} employer sectors`,
                `${field.paths.length} career paths`,
                `${inField.length} programmes on 4UNI`,
              ].map((s) => (
                <span key={s} style={{ fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999, color: `rgb(${rgb})`, background: rgba(rgb, 0.12), border: `1px solid ${rgba(rgb, 0.3)}` }}>{s}</span>
              ))}
            </div>
          </div>
        </Reveal>

        {picked && reported && <Reveal><ReportedCard outcome={reported} picked={picked} /></Reveal>}
        {picked && !reported && (
          <div style={{ ...CARD, padding: "16px 20px", fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.6, borderLeft: `3px solid ${rgba(rgb, 0.7)}` }}>
            {picked.uni.name} does not publish graduate outcomes for this programme that we have been able to verify yet. Below is what {field.name.toLowerCase()} graduates go on to do across Europe.
          </div>
        )}

        <FieldDetail field={field} rgb={rgb} />

        {/* ── Where to study it ──────────────────── */}
        <SectionTitle
          rgb={rgb}
          kicker="Where to study it"
          title={`${inField.length} ${field.name} programme${inField.length === 1 ? "" : "s"} on 4UNI`}
          note="Programmes marked with published outcomes have figures reported by the university or by official graduate surveys."
        />
        <Reveal>
          <div style={{ ...CARD, overflow: "hidden" }}>
            {inField
              .slice()
              .sort((a, b) => Number(b.reported) - Number(a.reported) || a.uni.country.localeCompare(b.uni.country) || a.uni.name.localeCompare(b.uni.name))
              .map((c, i, arr) => {
                const active = picked?.uni.id === c.uni.id && picked?.bachelorId === c.bachelorId;
                return (
                  <button
                    key={`${c.uni.id}/${c.bachelorId}`}
                    onClick={() => pickProgramme(c.uni.id, c.bachelorId)}
                    style={{
                      width: "100%", textAlign: "left", fontFamily: "inherit", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 12, padding: "12px 20px",
                      background: active ? rgba(rgb, 0.12) : "transparent",
                      border: "none", borderBottom: i === arr.length - 1 ? "none" : "1px solid var(--border)",
                      borderLeft: `3px solid ${active ? `rgb(${rgb})` : "transparent"}`,
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = rgba(rgb, 0.05); }}
                    onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
                  >
                    <span style={{ fontSize: 16, flexShrink: 0 }}>{c.uni.flag}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: "block", fontSize: 14, color: "var(--text-1)", fontWeight: 600 }}>{c.name}</span>
                      <span style={{ display: "block", fontSize: 12.5, color: "var(--text-3)" }}>{c.uni.name} · {c.uni.city}</span>
                    </span>
                    {c.reported && (
                      <span style={{ flexShrink: 0, fontSize: 10.5, fontWeight: 700, color: "var(--green)", background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.3)", padding: "3px 9px", borderRadius: 999 }}>
                        ✓ Published outcomes
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        </Reveal>

        {/* ── Method ─────────────────────────────── */}
        <div style={{ marginTop: 56, padding: "20px 22px", borderRadius: 12, background: "var(--panel)", border: "1px solid var(--border)" }}>
          <div style={{ ...MONO, marginBottom: 10 }}>How this page is built</div>
          <p style={{ fontSize: 13, color: "var(--text-2)", margin: "0 0 8px", lineHeight: 1.7 }}>
            Two kinds of information, kept separate. Roles, employers, career paths and the reality check describe the European job market for each field; they are written by 4UNI and apply to every programme in that field. Figures in the green box come from the university or from official graduate surveys, with the source linked and the date we checked it.
          </p>
          <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.7 }}>
            Most continental European universities publish outcomes only for master&apos;s graduates, because most of their bachelor graduates continue studying. When that is the case we say so.
          </p>
        </div>
      </div>
    </div>
  );
}
