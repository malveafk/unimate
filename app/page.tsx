"use client";

import React, { useEffect, useMemo, useState } from "react";
import { TransitionLink } from "./components/PageTransition";
import { universities } from "./data/universities";
import { universityMeta } from "./data/universityMeta";
import { daysUntilDeadline } from "./components/DeadlineCountdown";

// Hero design follows an unslop pass: unslop by Damir Sokolovsky (@heydamir),
// https://github.com/heydamir/unslop, CC BY 4.0.

/* ─── Intersection Observer hook ─────────────────── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─── 3D tilt helpers ─────────────────────────────── */
function onTiltMove(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
  const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  el.style.transition = "transform 0.08s ease, border-color 0.2s ease, box-shadow 0.2s ease";
  el.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 10}deg) translateZ(12px)`;
}
function onTiltLeave(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  el.style.transition = "transform 0.55s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease, box-shadow 0.2s ease";
  el.style.transform = "";
}

/* ─── Home sections content ───────────────────────── */
// Kept short on purpose: students skim, so each card is one idea and one line.
// Only describe what the site really does today.
const HOW_IT_WORKS = [
  { rgb: "52,211,153", title: "Find your university", text: "Browse European universities by country, subject or language, and shortlist the ones that fit." },
  { rgb: "201,163,92", title: "Check the real numbers", text: "Tuition, living costs, deadlines, entry requirements and where the degree can take you." },
  { rgb: "96,165,250", title: "Find a place to live", text: "Rooms and flats from our housing partners in your new city, with tips to stay safe." },
];

const FEATURES = [
  { rgb: "52,211,153", emoji: "🎓", title: "Universities", text: "{unis}+ universities with real tuition, living costs and programmes.", cta: "Explore universities", href: "/universities" },
  { rgb: "34,211,238", emoji: "⚖️", title: "Compare", text: "Put two universities side by side and see which one wins on cost and teaching.", cta: "Compare now", href: "/compare" },
  { rgb: "201,163,92", emoji: "📝", title: "Apply guide", text: "Step-by-step: documents, language tests and deadline countdowns.", cta: "Start your application", href: "/apply" },
  { rgb: "244,114,182", emoji: "🚀", title: "Career outcomes", text: "The jobs, employers and career paths each degree leads to.", cta: "See where it leads", href: "/careers" },
  { rgb: "96,165,250", emoji: "🏠", title: "Housing", text: "Rooms and flats from partner providers across Europe, on a map.", cta: "Browse housing", href: "/housing" },
  { rgb: "167,139,250", emoji: "💬", title: "AI assistant", text: "Ask anything about deadlines, paperwork, scholarships or visas.", cta: "Ask a question", href: "/chat" },
];

const TRUST = [
  { rgb: "52,211,153", emoji: "✓", title: "Checked against official sources", text: "University costs and requirements link to the official pages, with the date we checked them." },
  { rgb: "96,165,250", emoji: "🤝", title: "Housing from partner providers", text: "ClubHouse, helpHousing and Place to Stay. You book directly with them." },
  { rgb: "251,191,36", emoji: "🔒", title: "Safety first", text: "Never pay a deposit before you've seen the place and signed a contract." },
];


/* ─── Tokens: warm dark ramp, one gold accent ─────────── */
const C = {
  deep: "#12110f",
  bg: "#161513",
  card: "#1c1a18",
  raised: "#262421",
  line: "rgba(239,233,222,0.08)",
  text1: "#efe9de",
  text2: "#aaa398",
  text3: "#8a847a",
  accent: "#c9a35c",
  // Key-word colours: green = universities, blue = housing, gold = numbers and dates
  uni: "#74c69d",
  home: "#7fb2e5",
  onAccent: "#161513",
};
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/* ─── Line icons (lucide paths, 1.5 stroke) ───────────── */
function Icon({ d, size = 18 }: { d: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>
  );
}
const I = {
  cap: <><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></>,
  house: <><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></>,
  compare: <><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></>,
  apply: <><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></>,
  career: <><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></>,
  chat: <><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></>,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></>,
  people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  lock: <><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
};

/* ─── Hero photos: same city photos, slow crossfade ───── */
const SLIDES = [
  "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1800&q=72",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=72",
  "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=1800&q=72",
  "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1800&q=72",
];

function HeroPhotos() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", background: C.deep }}>
      {SLIDES.map((src, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" style={{
          position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
          opacity: k === i ? 1 : 0, transition: `opacity 1.2s ${EASE}`,
        }} />
      ))}
      {/* Neutral shade, darker on the left where the text sits */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(14,13,11,0.88) 0%, rgba(14,13,11,0.62) 48%, rgba(14,13,11,0.42) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 160, background: "linear-gradient(180deg, rgba(10,10,10,0) 0%, #0a0a0a 100%)" }} />
    </div>
  );
}

/* ─── Signature: the departures board of deadlines ───── */
type Row = { id: string; name: string; city: string; date: string; days: number };

function shortDate(d: string) {
  const [day, month] = d.split(" ");
  return `${day} ${month.slice(0, 3)}`;
}

function DeadlineBoard() {
  // The count is worked out in the browser (pages are built ahead of time).
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(t);
  }, []);

  const rows = useMemo<Row[] | null>(() => {
    if (now === null) return null;
    // The five best-known universities that still have a confirmed deadline ahead,
    // by overall QS rank ("QS (#8, 2027)"; subject rankings don't count), then by date.
    const list: (Row & { qs: number })[] = [];
    for (const u of universities) {
      const m = universityMeta[u.id];
      if (!m) continue;
      const days = daysUntilDeadline(m.applicationDeadline, now);
      if (days === null || days < 0) continue;
      const qs = Number(u.ranking?.match(/QS \(#(\d+), \d{4}/)?.[1] ?? Infinity);
      list.push({ id: u.id, name: u.name, city: u.city.split(" / ")[0], date: m.applicationDeadline, days, qs });
    }
    list.sort((a, b) => a.qs - b.qs || a.days - b.days);
    return list.slice(0, 5).sort((a, b) => a.days - b.days || a.qs - b.qs);
  }, [now]);

  return (
    <div className="hp-board" style={{
      background: C.card, border: `1px solid ${C.line}`, borderRadius: 16,
      boxShadow: "0 24px 60px rgba(0,0,0,0.45)", overflow: "hidden",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "16px 20px 12px", borderBottom: `1px solid ${C.line}` }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: C.text1 }}>Top universities, next deadlines</span>
        <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: C.text3 }}>2027 intake</span>
      </div>
      <div>
        {rows && rows.length === 0 && (
          <div style={{ padding: "20px", fontSize: 14, color: C.text2 }}>No confirmed deadlines right now. Dates for the next intake appear here once universities publish them.</div>
        )}
        {(rows ?? Array.from({ length: 5 }, () => null)).map((r, k) => (
          <TransitionLink key={r?.id ?? k} href={r ? `/universities/${r.id}` : "/universities"} style={{ textDecoration: "none" }}>
            <div className="hp-row hp-board-row" style={{
              display: "grid", alignItems: "center", gap: 16,
              padding: "12px 20px", borderTop: k === 0 ? "none" : `1px solid ${C.line}`, minHeight: 60, boxSizing: "border-box",
            }}>
              <div style={{ minWidth: 0 }}>
                <div title={r?.name} style={{ fontSize: 14, color: C.text1, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{r?.name ?? " "}</div>
                <div style={{ fontSize: 12, color: C.text3, marginTop: 2 }}>{r ? r.city : " "}<span className="hp-date-inline">{r ? ` · ${shortDate(r.date)}` : ""}</span></div>
              </div>
              <span className="hp-date-col" style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: C.text2, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                {r ? shortDate(r.date) : ""}
              </span>
              <span style={{
                justifySelf: "end", whiteSpace: "nowrap", fontSize: 15, fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums",
                color: k === 0 ? C.accent : C.text1,
              }}>
                {r ? `${r.days} ${r.days === 1 ? "day" : "days"}` : "—"}
              </span>
            </div>
          </TransitionLink>
        ))}
      </div>
      <TransitionLink href="/universities" style={{ textDecoration: "none" }}>
        <div className="hp-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", borderTop: `1px solid ${C.line}`, fontSize: 13, color: C.text2 }}>
          <span>All {universities.length} universities</span>
          <Icon d={I.arrow} size={16} />
        </div>
      </TransitionLink>
    </div>
  );
}

/* ─── Main page ───────────────────────────────────── */
export default function Home() {
  useReveal();

  // Real numbers pulled straight from the data — no more placeholder "X"
  const totalUniversities = universities.length;
  const totalCountries = new Set(universities.map((u) => u.country)).size;
  const n = totalUniversities;

  return (
    <>
      <style>{`
        .hp-root { -webkit-tap-highlight-color: transparent; }
        .hp-root a { touch-action: manipulation; }
        .hp-btn { user-select: none; -webkit-user-select: none; }
        .hp-row { transition: background-color 150ms ${EASE}; }
        .hp-btn { transition: background-color 150ms ${EASE}, transform 120ms ${EASE}; }
        .hp-card { transition: background-color 150ms ${EASE}; }
        /* Press feedback works on touch and mouse; hover only where a real pointer can hover */
        .hp-btn:active { transform: scale(0.97); }
        .hp-row:active, .hp-card:active { background: ${C.raised} !important; }
        @media (hover: hover) and (pointer: fine) {
          .hp-row:hover { background: ${C.raised}; }
          .hp-btn-primary:hover { background: #d4b06c !important; }
          .hp-btn-secondary:hover { background: #2e2b27 !important; }
          .hp-card:hover { background: ${C.raised} !important; }
          .hp-link:hover { color: ${C.text1} !important; }
        }
        a:focus-visible > div, a:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; border-radius: 12px; }
        @keyframes hpIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .hp-in { animation: hpIn 300ms ${EASE} both; }
        .hp-hero-grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); }
        .hp-steps { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .hp-main { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
        .hp-more { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .hp-trust { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .hp-two { grid-template-columns: 1fr 1fr; }
        .hp-board-row { grid-template-columns: minmax(0, 1fr) auto 88px; }
        .hp-date-inline { display: none; }
        @media (max-width: 520px) {
          .hp-board-row { grid-template-columns: minmax(0, 1fr) auto; }
          .hp-date-col { display: none; }
          .hp-date-inline { display: inline; }
        }
        @media (max-width: 900px) {
          .hp-hero-grid, .hp-main, .hp-two { grid-template-columns: minmax(0, 1fr); }
          .hp-more { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .hp-steps, .hp-trust { grid-template-columns: minmax(0, 1fr); }
          .hp-hero { padding-top: 112px !important; min-height: 0 !important; }
          .hp-h1 { font-size: 40px !important; }
        }
        @media (max-width: 520px) { .hp-more { grid-template-columns: minmax(0, 1fr); } }
        @media (prefers-reduced-motion: reduce) { .hp-in { animation: none; } }
      `}</style>
      <div className="hp-root" style={{ color: C.text1 }}>
      {/* ── Hero: city photo, text on the calm left side, board on the right ── */}
      <section className="hp-hero" style={{ position: "relative", minHeight: "100svh", display: "flex", alignItems: "center", padding: "128px 32px 96px", boxSizing: "border-box" }}>
        <HeroPhotos />
        <div className="hp-hero-grid" style={{ position: "relative", width: "100%", maxWidth: 1200, margin: "0 auto", display: "grid", gap: 64, alignItems: "center" }}>
          <div className="hp-in">
            <h1 className="hp-h1" style={{ fontSize: "clamp(40px, 5.4vw, 64px)", fontWeight: 500, lineHeight: 1.06, letterSpacing: "-0.03em", margin: 0, color: C.text1, maxWidth: 620 }}>
              Choose your <span style={{ color: C.uni }}>university</span> in Europe, and find somewhere to <span style={{ color: C.home }}>live</span> there
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "rgba(239,233,222,0.8)", margin: "24px 0 0", maxWidth: 520 }}>
              Tuition, living costs and deadlines for <span style={{ color: C.text1 }}>{n} universities</span> in <span style={{ color: C.text1 }}>{totalCountries} countries</span>,
              each checked against the university&apos;s own pages. Then rooms from our housing partners
              in your new city.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
              <TransitionLink href="/universities" className="hp-btn hp-btn-primary" style={{
                display: "inline-flex", alignItems: "center", gap: 8, height: 48, padding: "0 20px", borderRadius: 10,
                background: C.accent, color: C.onAccent, fontSize: 15, fontWeight: 500, textDecoration: "none",
              }}>
                Find your university <Icon d={I.arrow} size={16} />
              </TransitionLink>
              <TransitionLink href="/housing" className="hp-btn hp-btn-secondary" style={{
                display: "inline-flex", alignItems: "center", height: 48, padding: "0 20px", borderRadius: 10,
                background: C.raised, border: `1px solid ${C.line}`, color: C.text1, fontSize: 15, fontWeight: 500, textDecoration: "none",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
              }}>
                Browse housing
              </TransitionLink>
            </div>
          </div>
          <div className="hp-in" style={{ animationDelay: "60ms" }}>
            <DeadlineBoard />
          </div>
        </div>
      </section>

      </div>

      {/* ── Core Features — comes first ───────────────── */}
      <div style={{
        position: "relative",
        zIndex: 10,
        background: "var(--bg)",
        borderRadius: "28px 28px 0 0",
        boxShadow: "0 -28px 80px rgba(0,0,0,0.9), 0 -1px 0 rgba(255,255,255,0.07)",
      }}>
        <div style={{ width: 40, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, margin: "16px auto 0" }} />

        {/* CORE FEATURES CONTENT — inline below the handle */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px 88px" }}>
          {/* Header — plain heading, one word per feature highlighted in its own color, no eyebrow tag, no gradient-text */}
          <div className="reveal" style={{ marginBottom: 64, maxWidth: 620 }}>
            <h2 style={{ fontSize: "clamp(32px, 4.2vw, 48px)", fontWeight: 800, margin: 0, letterSpacing: "-1.3px", lineHeight: 1.15, color: "var(--text-1)" }}>
              Studying abroad really comes down to two things: <span style={{ color: "rgb(52,211,153)" }}>the right school</span>, and <span style={{ color: "rgb(96,165,250)" }}>somewhere decent to live</span>.
            </h2>
            <p style={{ fontSize: 15, color: "var(--text-2)", margin: "16px 0 0", lineHeight: 1.7, maxWidth: 460 }}>
              We&apos;ve got both covered — real numbers, not forty open tabs and a group chat full of rumours.
            </p>
          </div>

          {/* ── How it works: three steps ─────────────────── */}
          <div className="reveal" style={{ marginBottom: 72 }}>
            <div style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--accent)", marginBottom: 18 }}>How it works</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 14 }}>
              {HOW_IT_WORKS.map((step, i) => (
                <div key={step.title} style={{
                  position: "relative", borderRadius: 20, padding: "22px 22px 20px",
                  background: `linear-gradient(150deg, rgba(${step.rgb},0.16), rgba(${step.rgb},0.03) 70%)`,
                  border: `1px solid rgba(${step.rgb},0.3)`,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: "50%", marginBottom: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: `rgb(${step.rgb})`, color: "#0a0a0a", fontWeight: 800, fontSize: 17,
                    boxShadow: `0 6px 22px rgba(${step.rgb},0.45)`,
                  }}>{i + 1}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px", marginBottom: 6 }}>{step.title}</div>
                  <div style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.55 }}>{step.text}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Everything on 4UNI, as cards ───────────────── */}
          <div className="reveal" style={{ fontSize: 11, fontWeight: 700, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--text-3)", marginBottom: 18 }}>
            Everything in one place
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: 14 }}>
            {FEATURES.map((f, i) => (
              <TransitionLink key={f.title} href={f.href} style={{ textDecoration: "none" }}>
                <div
                  className={`reveal${i % 3 === 1 ? " reveal-d1" : ""}`}
                  onMouseMove={onTiltMove}
                  onMouseLeave={(e) => { onTiltLeave(e); e.currentTarget.style.borderColor = `rgba(${f.rgb},0.25)`; e.currentTarget.style.boxShadow = "none"; }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = `rgba(${f.rgb},0.6)`; e.currentTarget.style.boxShadow = `0 18px 44px rgba(${f.rgb},0.18)`; }}
                  style={{
                    height: "100%", boxSizing: "border-box", borderRadius: 20, padding: "22px 22px 20px",
                    background: "var(--surface)", border: `1px solid rgba(${f.rgb},0.25)`,
                    display: "flex", flexDirection: "column", gap: 10, cursor: "pointer",
                  }}
                >
                  <div style={{
                    width: 46, height: 46, borderRadius: 14, fontSize: 23,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: `rgba(${f.rgb},0.14)`, border: `1px solid rgba(${f.rgb},0.35)`,
                  }}>{f.emoji}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px" }}>{f.title}</div>
                  <div style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.55, flex: 1 }}>
                    {f.text.replace("{unis}", String(totalUniversities))}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: `rgb(${f.rgb})` }}>{f.cta} →</div>
                </div>
              </TransitionLink>
            ))}
          </div>

          {/* ── Trust strip: why students (and parents) can rely on it ── */}
          <div className="reveal" style={{
            marginTop: 56, borderRadius: 20, padding: "20px 22px",
            background: "linear-gradient(120deg, rgba(52,211,153,0.08), rgba(96,165,250,0.06) 50%, rgba(201,163,92,0.08))",
            border: "1px solid var(--border-strong)",
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "16px 26px",
          }}>
            {TRUST.map((t) => (
              <div key={t.title} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span aria-hidden style={{
                  flexShrink: 0, width: 30, height: 30, borderRadius: "50%", fontSize: 15,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: `rgba(${t.rgb},0.15)`, border: `1px solid rgba(${t.rgb},0.4)`,
                }}>{t.emoji}</span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--text-1)", marginBottom: 2 }}>{t.title}</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.5 }}>{t.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── About / Contact teaser ─────────────────── */}
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <div className="home-two-col" style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 32px 72px", display: "grid", gap: 56 }}>
            <div className="reveal">
              <div style={{ borderLeft: "2px solid var(--accent)", paddingLeft: 20 }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px", margin: "0 0 8px" }}>About 4UNI</h3>
                <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7, margin: 0 }}>
                  Made by students, for students. We built 4UNI because comparing universities
                  and finding housing abroad shouldn&rsquo;t take ten browser tabs and three group chats.
                </p>
                <TransitionLink href="/about" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, fontSize: 13, fontWeight: 600, color: "var(--accent)", textDecoration: "none" }} onMouseEnter={e => (e.currentTarget.style.opacity = "0.75")} onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>Read our story →</TransitionLink>
              </div>
            </div>

            <div className="reveal reveal-d1">
              <div style={{ borderLeft: "2px solid var(--accent)", paddingLeft: 20 }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px", margin: "0 0 8px" }}>Get in touch</h3>
                <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7, margin: 0 }}>
                  Questions, feedback, or something not working right — we read everything
                  that comes through.
                </p>
                <TransitionLink href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, fontSize: 13, fontWeight: 600, color: "var(--accent)", textDecoration: "none" }} onMouseEnter={e => (e.currentTarget.style.opacity = "0.75")} onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>Contact us →</TransitionLink>
              </div>
            </div>
          </div>
        </div>

      </div>

    </>
  );
}
