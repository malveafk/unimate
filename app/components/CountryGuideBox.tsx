import type { CountryGuide } from "../data/countryGuides";

// Contact box for a local guidance service, shown on the university pages
// of its country. Server component: two plain links, no state.
export default function CountryGuideBox({ guide, country }: { guide: CountryGuide; country: string }) {
  return (
    <section
      aria-label={`Help with studying in ${country}`}
      style={{
        marginTop: 28, borderRadius: 18, padding: "20px 20px 18px",
        background: "linear-gradient(150deg, rgba(249,115,22,0.14), rgba(249,115,22,0.03))",
        border: "1px solid rgba(249,115,22,0.35)",
      }}
    >
      <div style={{ fontSize: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.12em", color: "rgb(251,146,60)", marginBottom: 8 }}>
        Need help with the move?
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px", marginBottom: 6 }}>
        {guide.name}
      </div>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--text-2)" }}>{guide.tagline}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
        {guide.services.map((s) => (
          <span key={s} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-zinc-300">
            {s}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}>
        {guide.whatsapp && (
          <a
            href={guide.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black text-sm font-bold transition-all hover:bg-zinc-200"
          >
            Chat on WhatsApp
          </a>
        )}
        <a
          href={guide.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-sm font-bold text-white transition-all hover:bg-white/5"
        >
          Visit {guide.name}
        </a>
      </div>
    </section>
  );
}
