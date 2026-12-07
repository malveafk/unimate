import type { NextConfig } from "next";

// `next build`, `next start` and Vercel all run with NODE_ENV=production; the
// relaxations below are for `next dev` only.
const isProd = process.env.NODE_ENV === "production";

// The browser talks to Supabase directly (auth, catalogue queries), so the
// project origin has to be reachable: https for the REST/auth API, wss for
// Realtime. It is read from the same variable the browser client is built
// with. A missing or malformed variable must not crash the build, so the
// fallback is "any Supabase project" rather than an exception.
function supabaseSources(): string[] {
  try {
    const { origin } = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
    // Only what a CSP source can spell: http(s), a plain host, an optional
    // port. URL parsing accepts more in a host name, including ";" and ",",
    // which would end the directive or the whole policy.
    if (/^https?:\/\/[a-z0-9.-]+(:\d+)?$/.test(origin)) {
      return [origin, origin.replace(/^http/, "ws")];
    }
  } catch {
    // Unset or not a URL: use the fallback below.
  }
  return ["https://*.supabase.co", "wss://*.supabase.co"];
}

// Content-Security-Policy, one directive per line.
//
// What this policy does NOT do: script-src carries 'unsafe-inline', so an
// injected inline <script> or on* attribute still runs. Removing it takes a
// per-request nonce, which Next.js can only stamp on pages rendered
// dynamically through the proxy (and never on the static /housing-map.html);
// this site is mostly static, so that price was not paid.
// What it still does: script files load only from this origin and unpkg,
// fetch/XHR/WebSocket reach only this origin and Supabase, forms post only
// here, only our own pages can be framed or frame us, and <base> and plugins
// are off. It does not stop data from leaving, though: an injected script can
// still navigate away or request an image from any https host (img-src below).
const contentSecurityPolicy = [
  // Fallback for every fetch directive not listed below (media, manifest...).
  "default-src 'self'",
  // 'self' + 'unsafe-inline': Next.js chunks and its inline bootstrap scripts.
  // unpkg: Leaflet, for public/housing-map.html and for the srcDoc iframe in
  // app/components/UniversityMap.tsx, which inherits this policy and runs an
  // inline <script>. 'unsafe-eval' never ships: only React's dev tooling
  // needs it. Vercel Web Analytics (app/layout.tsx) loads from this origin in
  // production; under `next dev` it loads a debug build from
  // va.vercel-scripts.com instead, which only logs to the console.
  `script-src 'self' 'unsafe-inline' https://unpkg.com${isProd ? "" : " 'unsafe-eval' https://va.vercel-scripts.com"}`,
  // The app styles with inline style attributes everywhere; unpkg: Leaflet CSS.
  "style-src 'self' 'unsafe-inline' https://unpkg.com",
  // Any https image, on purpose. Listing photos are hot-linked from the
  // partners' own hosts, and that set changes with every partner import (run
  // from scripts/, which never touch this file): a host list here would
  // silently break photos on the next import. The same entry covers Unsplash,
  // Supabase storage and the Esri map tiles. The price: img-src no longer
  // limits where an image request can go. data: is for the inline SVG arrows
  // of the selects; blob: is not used yet (Next.js baseline).
  "img-src 'self' data: blob: https:",
  // next/font self-hosts Inter and JetBrains Mono: no font CDN to allow.
  "font-src 'self' data:",
  // fetch / WebSocket: our own API routes plus Supabase. Outside production,
  // also the dev server's hot-reload socket.
  `connect-src 'self' ${supabaseSources().join(" ")}${isProd ? "" : " ws://localhost:* ws://127.0.0.1:*"}`,
  // /housing-map.html. The university map is a srcDoc iframe: it is not
  // fetched from anywhere, so it needs no entry here.
  "frame-src 'self'",
  // The site frames its own /housing-map.html; nobody else may frame anything.
  "frame-ancestors 'self'",
  // No workers today. Stated so that a future one does not inherit script-src
  // (and with it unpkg).
  "worker-src 'self' blob:",
  // No plugins, no <base> hijacking of relative URLs, no form posting elsewhere.
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Production only: in development the site is plain http://localhost.
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Older twin of frame-ancestors, for clients that only read this one.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // A file is what its Content-Type says it is: no sniffing.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites learn which origin a visitor came from, never the page or its
  // query string.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Browser features the site does not use, switched off for it and for
  // anything it embeds.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // No Strict-Transport-Security on purpose: Vercel already sends HSTS, and
  // adding `preload` here would commit the whole domain for years, a decision
  // the owner has not made.
];

const nextConfig: NextConfig = {
  // Do not advertise the framework ("X-Powered-By: Next.js").
  poweredByHeader: false,
  headers() {
    // Every route, static files under /public (housing-map.html) included.
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
