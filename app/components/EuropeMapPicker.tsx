"use client";

import { useRef, useState } from "react";
import EUROPE from "../data/europeMap.json";
import { formatCurrency } from "@/utils/formatCurrency";

// A map of Europe to pick a country. Countries with universities on 4UNI are
// shaded green (darker = more universities) and show their count; a click opens
// that country's list. The country list next to the map does the same thing and
// is the main way to pick on a phone, where small countries are hard to tap.
//
// Outlines: Natural Earth 1:50m via world-atlas (public domain), projected to a
// Europe-centred equal-area view and simplified to keep the file small.

type CountryShape = { n: string; d: string; c?: number[] };
type CountryInfo = { country: string; flag: string; count: number; avgTuition: number | null };

// Natural Earth names that differ from the ones in our data
const ALIAS: Record<string, string> = { Czechia: "Czech Republic" };

const GREEN = "116,198,157";
// Visible part of the 800×740 drawing: trims empty sea and North Africa
const VB = { x: 60, y: 10, w: 720, h: 660 };

// Five solid greens, light = more universities. Solid colours read better on
// the dark sea than one green at different opacities.
const STEPS = ["#2f5a47", "#3c735a", "#4d9070", "#63ae88", "#82d1a5"];
const HOVER_FILL = "#b3efcb";

function shade(count: number) {
  if (count >= 20) return STEPS[4];
  if (count >= 8) return STEPS[3];
  if (count >= 4) return STEPS[2];
  if (count >= 2) return STEPS[1];
  return STEPS[0];
}

function tuitionLabel(avg: number | null) {
  if (avg === null) return null;
  return avg === 0 ? "Free tuition" : `Avg ${formatCurrency(avg)}/yr`;
}

export default function EuropeMapPicker({
  countries,
  onSelect,
}: {
  countries: CountryInfo[];
  onSelect: (country: string) => void;
}) {
  const [hover, setHoverName] = useState<string | null>(null);
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const byName = new Map(countries.map((c) => [c.country, c]));
  const shapes = (EUROPE as CountryShape[]).map((s) => ({ ...s, name: ALIAS[s.n] ?? s.n }));
  // Hover a country (from the map or the list) and place the card over it.
  // The map scales to fit its box, so the badge position is converted from
  // drawing units to pixels with the SVG's own transform.
  function setHover(name: string | null) {
    setHoverName(name);
    const shape = name ? shapes.find((s) => s.name === name) : undefined;
    const svg = svgRef.current, box = boxRef.current;
    if (!shape?.c || !svg || !box) { setTip(null); return; }
    const m = svg.getScreenCTM();
    if (!m) { setTip(null); return; }
    const pt = new DOMPoint(shape.c[0], shape.c[1]).matrixTransform(m);
    const r = box.getBoundingClientRect();
    setTip({ x: pt.x - r.left, y: pt.y - r.top });
  }
  const hovered = hover ? byName.get(hover) : undefined;
  const sorted = [...countries].sort((a, b) => b.count - a.count || a.country.localeCompare(b.country));

  return (
    <div className="emp-wrap">
      <style>{`
        .emp-wrap { display: grid; grid-template-columns: auto minmax(260px, 1fr); gap: 24px; align-items: start; }
        .emp-country { transition: fill 150ms cubic-bezier(0.22,1,0.36,1); outline: none; }
        .emp-land { filter: drop-shadow(0 2px 6px rgba(0,0,0,0.55)); }
        .emp-country:focus-visible { stroke: #efe9de; stroke-width: 2; }
        .emp-row { transition: background-color 150ms cubic-bezier(0.22,1,0.36,1); }
        .emp-row:active { background: var(--surface-2); }
        @media (hover: hover) and (pointer: fine) { .emp-row:hover { background: var(--surface-2); } }
        .emp-svg { height: min(70vh, 700px); width: auto !important; max-width: 100%; aspect-ratio: 720 / 660; }
        .emp-list { max-height: min(70vh, 700px); overflow-y: auto; overscroll-behavior: contain; }
        @media (max-width: 860px) { .emp-wrap { grid-template-columns: minmax(0, 1fr); } .emp-list { max-height: none; } .emp-svg { height: auto; width: 100% !important; } }
      `}</style>

      {/* Map */}
      <div ref={boxRef} style={{ position: "relative", background: "radial-gradient(120% 90% at 40% 35%, #13202a 0%, #0c1318 70%)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
        <svg ref={svgRef} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="emp-svg" style={{ display: "block", width: "100%" }} role="group" aria-label="Map of Europe: choose a country">
          <g className="emp-land">
          {[...shapes].sort((a, b) => Number(a.name === hover) - Number(b.name === hover)).map((s) => {
            const info = byName.get(s.name);
            if (!info) {
              return <path key={s.n} d={s.d} fill="#2a2825" stroke="#3d3a35" strokeWidth={0.7} />;
            }
            const isHover = hover === s.name;
            return (
              <path
                key={s.n}
                className="emp-country"
                d={s.d}
                fill={isHover ? HOVER_FILL : shade(info.count)}
                stroke={isHover ? "#efe9de" : "#1a2a22"}
                strokeWidth={isHover ? 1.6 : 0.8}
                strokeLinejoin="round"
                tabIndex={0}
                role="button"
                aria-label={`${info.country}: ${info.count} ${info.count === 1 ? "university" : "universities"}`}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHover(s.name)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(s.name)}
                onBlur={() => setHover(null)}
                onClick={() => onSelect(info.country)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(info.country); } }}
              />
            );
          })}
          </g>

          {/* Count badges, so the numbers read without hovering (and on phones) */}
          {shapes.map((s) => {
            const info = byName.get(s.name);
            if (!info || !s.c) return null;
            const [x, y] = s.c;
            const label = String(info.count);
            const w = label.length > 1 ? 26 : 20;
            const on = hover === s.name;
            return (
              <g key={`b-${s.n}`} style={{ pointerEvents: "none" }}>
                <rect x={x - w / 2} y={y - 10} width={w} height={20} rx={10} fill={on ? "#161513" : "#efe9de"} stroke="rgba(0,0,0,0.35)" strokeWidth={0.6} />
                <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={600} fontFamily="var(--font-mono)" fill={on ? "#efe9de" : "#161513"}>{label}</text>
              </g>
            );
          })}
        </svg>

        {/* Hover card */}
        {hovered && tip && (
          <div style={{
            position: "absolute",
            left: tip.x,
            top: tip.y,
            transform: "translate(-50%, calc(-100% - 16px))",
            background: "#1c1a18", border: "1px solid rgba(239,233,222,0.1)", borderRadius: 10,
            padding: "8px 12px", pointerEvents: "none", whiteSpace: "nowrap",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          }}>
            <div style={{ fontSize: 14, color: "#efe9de", fontWeight: 500 }}>{hovered.flag} {hovered.country}</div>
            <div style={{ fontSize: 12, color: "#aaa398", marginTop: 2 }}>
              {hovered.count} {hovered.count === 1 ? "university" : "universities"}
              {tuitionLabel(hovered.avgTuition) && <> · <span style={{ color: `rgb(${GREEN})` }}>{tuitionLabel(hovered.avgTuition)}</span></>}
            </div>
          </div>
        )}

        {/* Legend */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "var(--text-3)", padding: "10px 16px", borderTop: "1px solid var(--border)", background: "var(--surface)" }}>
          <span>Fewer</span>
          <span style={{ display: "flex", gap: 2 }}>
            {STEPS.map((c) => (
              <span key={c} style={{ width: 16, height: 8, borderRadius: 2, background: c }} />
            ))}
          </span>
          <span>More universities</span>
        </div>
      </div>

      {/* Country list, in sync with the map */}
      <div className="emp-list" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16 }}>
        {sorted.length === 0 && (
          <div style={{ padding: 16, fontSize: 13, color: "var(--text-3)" }}>No universities match these filters.</div>
        )}
        {sorted.map((c, i) => (
          <button
            key={c.country}
            type="button"
            className="emp-row"
            onClick={() => onSelect(c.country)}
            onMouseEnter={() => setHover(c.country)}
            onMouseLeave={() => setHover(null)}
            style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left",
              padding: "10px 16px", minHeight: 44, boxSizing: "border-box",
              background: hover === c.country ? "var(--surface-2)" : "transparent",
              border: "none", borderTop: i === 0 ? "none" : "1px solid var(--border)",
              cursor: "pointer", fontFamily: "inherit", touchAction: "manipulation",
            }}
          >
            <span style={{ fontSize: 18, lineHeight: 1, flexShrink: 0 }}>{c.flag}</span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", fontSize: 14, color: "var(--text-1)" }}>{c.country}</span>
              {tuitionLabel(c.avgTuition) && (
                <span style={{ display: "block", fontSize: 12, color: "var(--text-3)", marginTop: 1 }}>{tuitionLabel(c.avgTuition)}</span>
              )}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontFamily: "var(--font-mono)", color: "var(--text-1)", fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>
              <span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: shade(c.count) }} />
              {c.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
