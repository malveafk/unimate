"use client";

import { useRef, useEffect, useCallback } from "react";
import { housingCityCoords, type ApartmentPin } from "../data/housing-cities";

type Props = {
  apartmentPins: ApartmentPin[];
};

export default function HousingMap({ apartmentPins }: Props) {
  const iframeRef  = useRef<HTMLIFrameElement>(null);
  const readyRef   = useRef(false);

  // Always keep a ref to the current props so listeners never go stale.
  // Updated in an effect with no dependency list: it runs after every render
  // and, being declared first, before the effect below that sends the pins.
  const propsRef = useRef({ apartmentPins });
  useEffect(() => {
    propsRef.current = { apartmentPins };
  });

  /* ── Build derived data ──────────────────────────────────────────── */
  function buildPayload() {
    const { apartmentPins } = propsRef.current;

    const cities = Object.entries(housingCityCoords).map(([name, c]) => ({
      name, ...c,
      apartmentCount: apartmentPins.filter(p => p.city === name).length,
    }));

    // The map only draws and identifies apartment pins: send it just that, not
    // thousands of full listing objects.
    const apts = apartmentPins.map(({ id, city, lat, lng }) => ({ id, city, lat, lng }));

    // public/housing-map.html still takes a roommates list and a filter from
    // when the map showed roommate profiles too; it gets an empty list.
    return { type: "init-map", cities, roommates: [], apts, filter: "apartments" };
  }

  /* ── Send current data to the iframe ────────────────────────────── */
  // Addressed to our own origin: the iframe is served from /public on this same
  // origin, so the browser drops the message if it ever shows anything else.
  // A page with an opaque origin reports it as the string "null", which is not
  // a valid target: postMessage would throw. Nothing is sent in that case.
  const sendMapData = useCallback(() => {
    const origin = window.location.origin;
    if (!origin || origin === "null") return;
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify(buildPayload()), origin
    );
  }, []);

  /* ── Listen for "map-ready" from the iframe ─────────────────────── */
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      // Only our own map iframe may talk to us: same origin AND that exact window.
      const mapWindow = iframeRef.current?.contentWindow;
      if (e.origin !== window.location.origin) return;
      if (!mapWindow || e.source !== mapWindow) return;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.type === "map-ready") {
          readyRef.current = true;
          sendMapData();
        }
      } catch { /* ignore non-JSON */ }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [sendMapData]);

  /* ── Re-send whenever filter / pins change ──────────────────────── */
  // The page hands over freshly filtered arrays on every render, so comparing
  // the arrays themselves would rebuild every marker each time anything on the
  // page changes (typing in the search box, opening a listing…). With thousands
  // of pins that is a visible stutter: compare what is actually on the map.
  const pinsKey = apartmentPins.map(p => p.id).join(",");
  useEffect(() => {
    if (readyRef.current) sendMapData();
  }, [pinsKey, sendMapData]);

  /* ── Fallback: iframe onLoad (in case map-ready fired before listener) ── */
  const onLoad = useCallback(() => {
    if (!readyRef.current) {
      // Give the iframe script 200 ms to fire map-ready; if not, push data anyway
      setTimeout(() => {
        if (!readyRef.current) {
          readyRef.current = true;
          sendMapData();
        }
      }, 200);
    }
  }, [sendMapData]);

  return (
    <div style={{ position: "relative" }}>

      {/* ── Legend (React-rendered, sits above iframe) ─── */}
      <div style={{
        position: "absolute", top: 12, left: 12, zIndex: 10,
        display: "flex", gap: 8, flexDirection: "column",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        borderRadius: 10,
        padding: "10px 14px",
        pointerEvents: "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171", flexShrink: 0 }} />
          <span style={{ fontSize: 11, color: "rgba(0,0,0,0.65)", fontWeight: 600, fontFamily: "Arial, sans-serif" }}>
            Apartments ({apartmentPins.length})
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(0,0,0,0.18)", border: "1px solid rgba(0,0,0,0.25)", flexShrink: 0 }} />
          <span style={{ fontSize: 11, color: "rgba(0,0,0,0.35)", fontWeight: 600, fontFamily: "Arial, sans-serif" }}>
            Cities (click to explore)
          </span>
        </div>
      </div>

      {/* ── Map iframe (served same-origin — no sandbox needed) ─── */}
      <iframe
        ref={iframeRef}
        src="/housing-map.html"
        onLoad={onLoad}
        style={{
          width: "100%",
          height: 480,
          border: "none",
          borderRadius: 16,
          display: "block",
        }}
        title="Housing Map"
      />
    </div>
  );
}
