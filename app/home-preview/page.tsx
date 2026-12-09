"use client";

// PREVIEW ONLY — an "unslopped" version of the home page to compare with the
// real one at "/". Not linked from anywhere. Delete this folder before pushing
// unless the redesign is approved and moved into app/page.tsx.
//
// Design pass follows unslop by Damir Sokolovsky (@heydamir),
// https://github.com/heydamir/unslop, CC BY 4.0.

import React, { useEffect, useMemo, useState } from "react";
import { TransitionLink } from "../components/PageTransition";
import { universities } from "../data/universities";
import { universityMeta } from "../data/universityMeta";
import { daysUntilDeadline } from "../components/DeadlineCountdown";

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
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 160, background: `linear-gradient(180deg, rgba(22,21,19,0) 0%, ${C.bg} 100%)` }} />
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
    const list: Row[] = [];
    for (const u of universities) {
      const m = universityMeta[u.id];
      if (!m) continue;
      const days = daysUntilDeadline(m.applicationDeadline, now);
      if (days === null || days < 0) continue;
      list.push({ id: u.id, name: u.name, city: u.city.split(" / ")[0], date: m.applicationDeadline, days });
    }
    list.sort((a, b) => a.days - b.days || a.name.localeCompare(b.name));
    return list.slice(0, 5);
  }, [now]);

  return (
    <div className="hp-board" style={{
      background: C.card, border: `1px solid ${C.line}`, borderRadius: 16,
      boxShadow: "0 24px 60px rgba(0,0,0,0.45)", overflow: "hidden",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "16px 20px 12px", borderBottom: `1px solid ${C.line}` }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: C.text1 }}>Next application deadlines</span>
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

/* ─── Content ─────────────────────────────────────────── */
const STEPS = [
  { color: "uni", title: "Shortlist universities", text: "Filter by country, subject or language and keep the ones that fit." },
  { color: "accent", title: "Check the real numbers", text: "Tuition, living costs, deadlines and entry requirements, each with its official source." },
  { color: "home", title: "Find a place to live", text: "Rooms and flats from our housing partners in your new city." },
];

const MORE = [
  { color: "#6cc5d6", icon: I.compare, title: "Compare", text: "Two universities side by side", href: "/compare" },
  { color: "#c9a35c", icon: I.apply, title: "Apply guide", text: "Documents, tests and deadlines", href: "/apply" },
  { color: "#e59ab8", icon: I.career, title: "Career outcomes", text: "Where each degree leads", href: "/careers" },
  { color: "#ab9bea", icon: I.chat, title: "Ask the assistant", text: "Visas, paperwork, scholarships", href: "/chat" },
];

const TRUST = [
  { color: "#74c69d", icon: I.shield, title: "Checked against official sources", text: "Costs and requirements link to the university's own pages, with the date we checked them." },
  { color: "#7fb2e5", icon: I.people, title: "Housing from partner providers", text: "ClubHouse, helpHousing and Place to Stay. You book directly with them." },
  { color: "#c9a35c", icon: I.lock, title: "Never pay before viewing", text: "Don't send a deposit until you've seen the place and signed a contract." },
];

/* ─── Page ────────────────────────────────────────────── */
export default function HomePreview() {
  const totalCountries = new Set(universities.map((u) => u.country)).size;
  const n = universities.length;

  return (
    <div className="hp-root" style={{ background: C.bg, color: C.text1 }}>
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

      {/* ── Two things to sort out ── */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "96px 32px 0" }}>
        <h2 style={{ fontSize: "clamp(28px, 3.2vw, 36px)", fontWeight: 500, lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, maxWidth: 640 }}>
          Two things to sort out before you move: <span style={{ color: C.uni }}>the right university</span>, and <span style={{ color: C.home }}>a place to live</span>
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: C.text2, margin: "16px 0 0", maxWidth: 560 }}>
          Both are here, with real numbers instead of forty open tabs and a group chat full of rumours.
        </p>

        <div className="hp-steps" style={{ display: "grid", gap: 32, marginTop: 48 }}>
          {STEPS.map((s, k) => (
            <div key={s.title} style={{ borderTop: `1px solid ${C[s.color as "uni" | "accent" | "home"]}55`, paddingTop: 20 }}>
              <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: C[s.color as "uni" | "accent" | "home"], fontVariantNumeric: "tabular-nums" }}>0{k + 1}</div>
              <div style={{ fontSize: 17, fontWeight: 500, margin: "12px 0 8px" }}>{s.title}</div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: C.text2 }}>{s.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── The two main things, then the rest ── */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 0" }}>
        <div className="hp-main" style={{ display: "grid", gap: 16 }}>
          <TransitionLink href="/universities" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="hp-card" style={{ height: "100%", boxSizing: "border-box", background: C.card, border: `1px solid ${C.line}`, borderRadius: 16, padding: 32, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: C.uni, fontSize: 14 }}>
                <Icon d={I.cap} /> Universities
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 32 }}>
                <span style={{ fontSize: 56, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: C.uni }}>{n}</span>
                <span style={{ fontSize: 15, color: C.text2 }}>universities in {totalCountries} countries</span>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: C.text2, margin: "16px 0 0", maxWidth: 460, flex: 1 }}>
                Real tuition and living costs, programmes taught in English, entry requirements and the date each one was checked.
              </p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 24, fontSize: 14, fontWeight: 500, color: C.uni }}>
                Explore universities <Icon d={I.arrow} size={16} />
              </span>
            </div>
          </TransitionLink>

          <TransitionLink href="/housing" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="hp-card" style={{ height: "100%", boxSizing: "border-box", background: C.card, border: `1px solid ${C.line}`, borderRadius: 16, padding: 32, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, color: C.home, fontSize: 14 }}>
                <Icon d={I.house} /> Housing
              </div>
              <div style={{ fontSize: 24, fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.01em", marginTop: 32 }}>
                Rooms and flats from <span style={{ color: C.home }}>partner providers</span>, on a map
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: C.text2, margin: "16px 0 0", flex: 1 }}>
                ClubHouse, helpHousing and Place to Stay. Filter by city and budget, then contact them directly.
              </p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 24, fontSize: 14, fontWeight: 500, color: C.home }}>
                Browse housing <Icon d={I.arrow} size={16} />
              </span>
            </div>
          </TransitionLink>
        </div>

        <div className="hp-more" style={{ display: "grid", gap: 16, marginTop: 16 }}>
          {MORE.map((m) => (
            <TransitionLink key={m.href} href={m.href} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="hp-card" style={{ height: "100%", boxSizing: "border-box", background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: "16px 20px", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: m.color, marginTop: 1, flexShrink: 0 }}><Icon d={m.icon} /></span>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>{m.title}</div>
                  <div style={{ fontSize: 13, color: C.text2, marginTop: 4 }}>{m.text}</div>
                </div>
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>

      {/* ── Why you can rely on it ── */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 0" }}>
        <div className="hp-trust" style={{ display: "grid", gap: 32, borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, padding: "32px 0" }}>
          {TRUST.map((t) => (
            <div key={t.title} style={{ display: "flex", gap: 12 }}>
              <span style={{ color: t.color, flexShrink: 0, marginTop: 1 }}><Icon d={t.icon} /></span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{t.title}</div>
                <div style={{ fontSize: 13, lineHeight: 1.55, color: C.text2, marginTop: 4 }}>{t.text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── About / contact ── */}
      <section className="hp-two" style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px 96px", display: "grid", gap: 48 }}>
        {[
          { title: "About 4UNI", text: "Made by students, for students. We built 4UNI because comparing universities and finding housing abroad shouldn't take ten browser tabs and three group chats.", cta: "Read our story", href: "/about" },
          { title: "Get in touch", text: "Questions, feedback, or something not working right? We read everything that comes through.", cta: "Contact us", href: "/contact" },
        ].map((b) => (
          <div key={b.title}>
            <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0 }}>{b.title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: C.text2, margin: "8px 0 0", maxWidth: 460 }}>{b.text}</p>
            <TransitionLink href={b.href} className="hp-link" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, fontSize: 14, fontWeight: 500, color: C.accent, textDecoration: "none" }}>
              {b.cta} <Icon d={I.arrow} size={16} />
            </TransitionLink>
          </div>
        ))}
      </section>
    </div>
  );
}
