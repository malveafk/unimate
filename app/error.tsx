"use client";

import { useEffect } from "react";
import Link from "next/link";

// Site-wide error boundary. Without it, an exception while rendering a page
// leaves the visitor on Next's bare "Application error" screen with no way
// forward. Same look as app/not-found.tsx. `retry` re-fetches and re-renders
// the page (Next 16; see node_modules/next/dist/docs, file-conventions/error).
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Shown in the browser console and picked up by the host's error log.
    console.error("Page error:", error);
  }, [error]);

  return (
    <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: "80px 24px", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-3)", margin: 0 }}>
        Something went wrong
      </p>
      <h1 style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 800, letterSpacing: "-1px", color: "var(--text-1)", margin: 0 }}>
        This page could not be shown
      </h1>
      <p style={{ fontSize: 15, color: "var(--text-2)", maxWidth: 420, lineHeight: 1.6, margin: 0 }}>
        It is a problem on our side, not something you did. Try again, or go back to the home page.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
        <button type="button" onClick={() => retry()} className="btn-primary" style={{ fontSize: 14 }}>Try again</button>
        <Link href="/" className="btn-ghost" style={{ fontSize: 14 }}>Back home</Link>
      </div>
    </div>
  );
}
