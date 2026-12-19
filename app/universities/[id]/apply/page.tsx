"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import { universities } from "../../../data/universities";
import { universityMeta } from "../../../data/universityMeta";
import { getUniversityCosts, formatMoney } from "../../../../utils/universityCosts";
import ApplyPageLayout from "../../../components/ApplyPageLayout";
import { daysUntilDeadline } from "../../../components/DeadlineCountdown";
import { cityWithListings } from "../../../../utils/housing";
import { programmeDeadline } from "../../../../utils/deadlines";

// ── Helpers ───────────────────────────────────────────────────────

const MONTH_NAMES = ["","January","February","March","April","May","June","July","August","September","October","November","December"];

// Countdown only for confirmed dates written as "D Month YYYY". Estimates such
// as "Expected June 2027" would otherwise be parsed by V8 as 1 June and shown as
// an exact number of days; past dates would show a negative count.
// Same count as the countdown chips on the university pages, so the two
// never disagree by a day.
function daysUntil(deadline: string): number | null {
  const days = daysUntilDeadline(deadline);
  return days !== null && days >= 0 ? days : null;
}

// Lines of the admission requirements that are about language proof: a test,
// a CEFR level or the language of instruction. The diploma line is excluded
// because it mentions languages only as school subjects.
const LANGUAGE_LINE = /IELTS|TOEFL|Cambridge|Duolingo|DSH|TestDaF|telc|Goethe|TISUS|Svenska 3|Studieprøven|\b[ABC][12]\b|[Tt]aught (in|mainly in|entirely in)|[Pp]roof of (English|German|French|Dutch)|academic Danish|both Norwegian and English|language/;
function languageLines(requirements: string[] | undefined): string[] {
  return (requirements ?? []).filter(r => LANGUAGE_LINE.test(r) && !/^Italian Diploma/.test(r));
}

// ── Application steps definition ─────────────────────────────────

type Step = {
  id: string;
  label: string;
  icon: React.ReactNode;
  status: "done" | "current" | "pending";
};

// ── Assistant card (right column) ─────────────────────────────────
//
// This panel used to hold a second chat behind a paid lock that nobody could
// open, while the steps told students to "ask the AI assistant". The free
// chat at /chat already answers these questions, so the guide links to it
// instead. /chat reads ?q= and puts the text in its input box WITHOUT sending
// it (see app/chat/page.tsx): the student can edit the question first, and a
// click alone does not use one of the free daily messages.

function chatHref(question: string): string {
  return `/chat?q=${encodeURIComponent(question)}`;
}

// Every question names the university in full: the chat finds the right
// record in its knowledge base by reading the text of the question.
// Questions about the application also name the programme chosen in step 2,
// because documents, deadlines and letters can differ between two programmes
// of the same university.
function assistantQuestions(uniName: string, city: string, programme: string) {
  const target = programme ? `${programme} at ${uniName}` : uniName;
  return {
    apply: `I want to apply to ${target}. Can you explain the steps?`,
    documents: `Which documents do I need to apply to ${target}?`,
    deadlines: `What are the application deadlines for ${target}?`,
    letter: `Do I need a motivation letter for ${target}? How do I write a good one?`,
    moving: `What should I do before I move to ${city} to study at ${uniName}?`,
    scholarships: `Which scholarships can I apply for at ${uniName}?`,
    practical: `I got a place at ${uniName}. How do I register my address, get health insurance and open a bank account in ${city}?`,
  };
}

// Links to the chat inside a sentence of a step. Underlined, so the link does
// not depend on colour alone to be seen.
const INLINE_ASK_LINK: React.CSSProperties = { color: "var(--accent)", fontWeight: 600, textDecoration: "underline" };

function AskAssistantCard({ uniName, city, ask }: { uniName: string; city: string; ask: ReturnType<typeof assistantQuestions> }) {
  const topics = [
    { label: "Which documents do I need?", question: ask.documents },
    { label: "When are the deadlines?", question: ask.deadlines },
    { label: "Do I need a motivation letter?", question: ask.letter },
    { label: `What to do before moving to ${city}`, question: ask.moving },
  ];

  return (
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: 16 }}>
      <div style={{ padding: 18, borderRadius: 14, border: "1px solid var(--border)", background: "var(--surface)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, flexShrink: 0, background: "rgba(201,163,92,0.15)", border: "1px solid rgba(201,163,92,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(201,163,92)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h2 style={{ fontSize: 15, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px", lineHeight: 1.25, margin: 0 }}>Ask the 4UNI assistant</h2>
        </div>
        <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, margin: "0 0 14px" }}>
          Not sure about a step? Ask in the free chat. Each link opens the chat with a question about {uniName} already written. You can change it before you send it.
        </p>
        <Link
          href={chatHref(ask.apply)}
          style={{ display: "block", padding: "11px 12px", borderRadius: 10, background: "var(--accent)", color: "var(--bg)", fontSize: 13, fontWeight: 700, textDecoration: "none", textAlign: "center", transition: "opacity 0.15s" }}
          onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.88")}
          onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
        >
          Ask how to apply →
        </Link>
        <div style={{ fontWeight: 700, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", margin: "16px 0 8px" }}>Or start with a question</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {topics.map(({ label, question }) => (
            <Link
              key={label}
              href={chatHref(question)}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 8, border: "1px solid var(--border)", background: "rgba(255,255,255,0.02)", fontSize: 13, color: "var(--text-1)", textDecoration: "none", lineHeight: 1.4, transition: "border-color 0.15s" }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-strong)")}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)")}
            >
              <span>{label}</span>
              <span aria-hidden="true" style={{ color: "var(--text-3)", flexShrink: 0 }}>→</span>
            </Link>
          ))}
        </div>
        <p style={{ fontSize: 11, color: "var(--text-3)", lineHeight: 1.5, margin: "12px 0 0" }}>The chat is free. You can ask a few questions every day.</p>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────

export default function ApplyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const uni = universities.find(u => u.id === id);
  if (!uni) notFound();

  const meta = universityMeta[uni.id];
  const searchParams = useSearchParams();
  const requestedProgramme = searchParams.get("programme");
  const costs = getUniversityCosts(uni);
  const [activeStep, setActiveStep] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());
  const [selectedProgramme, setSelectedProgramme] = useState(
    (requestedProgramme && uni.bachelors.some(b => b.id === requestedProgramme))
      ? requestedProgramme
      : uni.bachelors[0]?.id ?? ""
  );

  // The "Find an apartment on 4UNI" card of the housing step is shown only
  // when the city has listings on 4UNI: null while the count loads, if it
  // fails, or when the city has none.
  const [housingCity, setHousingCity] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    cityWithListings(uni.city)
      .then(found => { if (!cancelled) setHousingCity(found?.city ?? null); })
      .catch(e => console.error("Failed to count housing listings:", e));
    return () => { cancelled = true; };
  }, [uni.city]);

  const programme = uni.bachelors.find(b => b.id === selectedProgramme) ?? uni.bachelors[0];
  const ask = assistantQuestions(uni.name, uni.city, programme?.name ?? "");

  // The programme's own deadline first, then the university's main one.
  const resolved = programmeDeadline(uni.id, programme);
  const deadline = resolved?.date ?? "Check university website";
  const days = resolved ? daysUntil(resolved.date) : null;
  const langLines = languageLines(meta?.requirements);
  const platform = meta?.applicationPlatform ?? null;

  const STEPS = [
    {
      id: "eligibility",
      label: "Check eligibility",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
    },
    {
      id: "programme",
      label: "Choose programme",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
    },
    {
      id: "documents",
      label: "Prepare documents",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    },
    {
      id: "language",
      label: "Language proof",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    },
    {
      id: "submit",
      label: "Submit application",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    },
    {
      id: "housing",
      label: "Sort housing",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    },
    {
      id: "response",
      label: "Wait for response",
      icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    },
  ];

  // Step content
  const CONTENT: Record<string, React.ReactNode> = {
    eligibility: (
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 12 }}>Admission requirements</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {(meta?.requirements ?? ["Check the university website for requirements"]).map((r: string, i: number) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgb(52,211,153)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span style={{ fontSize: 14, color: "var(--text-1)", lineHeight: 1.55 }}>{r}</span>
              </div>
            ))}
          </div>
          {meta && (
            <div style={{ marginTop: 12, fontSize: 13, color: "var(--text-3)", lineHeight: 1.6 }}>
              <a href={meta.diplomaLink} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>Diploma requirements for your country →</a>
              <div>Checked on the official pages on {meta.checkedOn}</div>
            </div>
          )}
        </div>
        {meta?.scholarships && (
          <div style={{ padding: "16px 18px", borderRadius: 12, border: "1px solid rgba(251,191,36,0.25)", background: "rgba(251,191,36,0.05)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "rgb(251,191,36)", marginBottom: 5 }}>🎓 Scholarships available</div>
            <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.6 }}>
              {uni.name} offers merit and need-based scholarships for international students. <Link href={chatHref(ask.scholarships)} style={INLINE_ASK_LINK}>Ask the 4UNI assistant</Link> for details.
            </p>
          </div>
        )}
      </div>
    ),

    programme: (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 4 }}>Available programmes</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {uni.bachelors.map(b => (
              <div
                key={b.id}
                onClick={() => setSelectedProgramme(b.id)}
                style={{
                  padding: "14px 16px", borderRadius: 12, cursor: "pointer",
                  border: selectedProgramme === b.id ? "1px solid rgba(201,163,92,0.5)" : "1px solid var(--border)",
                  background: selectedProgramme === b.id ? "rgba(201,163,92,0.07)" : "var(--surface)",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)" }}>{b.name}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", color: "var(--text-3)" }}>{b.duration}</span>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.25)", color: "rgb(96,165,250)" }}>{b.language}</span>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0, lineHeight: 1.55, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
        {programme && (
          <div style={{ padding: "18px 20px", borderRadius: 14, border: "1px solid rgba(201,163,92,0.3)", background: "rgba(201,163,92,0.05)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "rgb(201,163,92)", marginBottom: 10 }}>Selected: {programme.name}</div>
            <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.65, margin: "0 0 14px" }}>{programme.description}</p>
            {programme.courses.length > 0 && (
              <>
                <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Year 1 courses</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {programme.courses.filter(c => c.year === 1).map(c => (
                    <span key={c.name} title={c.nameEn} style={{ padding: "3px 9px", borderRadius: 6, border: "1px solid var(--border)", fontSize: 11, color: "var(--text-3)", background: "rgba(255,255,255,0.02)" }}>{c.name}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    ),

    documents: (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 4 }}>What to prepare</div>
        {[
          { icon: "🎓", title: "Diploma / High school certificate", desc: "Official copy of your secondary school diploma (or a provisional certificate if you are still in your final year). Some universities ask for a certified translation: check the admission requirements.", required: true },
          { icon: "📊", title: "Official grade transcripts", desc: "Complete academic record from your secondary school, showing all subjects and grades.", required: true },
          { icon: "✍️", title: "Motivation letter or personal statement", desc: "Required by some universities only (for example the UCAS personal statement, essays for selective programmes). Check the admission requirements for this university.", required: false },
          { icon: "📋", title: "CV / Résumé", desc: "Requested by some universities and selective programmes. Keep it to 1 page.", required: false },
          { icon: "🌐", title: "Language certificate", desc: "Needed when the programme is not taught in your language. The language step lists what this university asks for.", required: langLines.length > 0 },
          { icon: "🪪", title: "Passport / ID copy", desc: "Valid government-issued photo ID.", required: true },
          { icon: "📝", title: "Reference letter", desc: "Required by some systems (for example a teacher reference on UCAS) and by selective programmes.", required: false },
          { icon: "💰", title: "Proof of funds (if required)", desc: "Mainly for students who need a visa. Check the university website.", required: false },
        ].map(({ icon, title, desc, required }) => (
          <div key={title} style={{ display: "flex", gap: 14, padding: "16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
            <div style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)" }}>{title}</span>
                <span style={{
                  fontSize: 9, padding: "2px 6px", borderRadius: 4, fontFamily: "var(--font-mono)", letterSpacing: "0.06em", fontWeight: 700,
                  background: required ? "rgba(248,113,113,0.12)" : "rgba(255,255,255,0.05)",
                  border: required ? "1px solid rgba(248,113,113,0.3)" : "1px solid var(--border)",
                  color: required ? "rgb(248,113,113)" : "var(--text-3)",
                }}>{required ? "REQUIRED" : "IF REQUESTED"}</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.6 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    ),

    language: (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 4 }}>
          Language of instruction
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
          {uni.languages.map(l => (
            <span key={l} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid rgba(96,165,250,0.3)", background: "rgba(96,165,250,0.08)", fontSize: 13, fontWeight: 700, color: "rgb(96,165,250)" }}>{l}</span>
          ))}
        </div>
        <>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-1)", marginBottom: 4 }}>What {uni.name} asks for</div>
          {(langLines.length > 0 ? langLines : ["The language requirement is set for each programme: check the university's admission page."]).map((line, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: `rgb(${["52,211,153", "96,165,250", "201,163,92", "251,191,36"][i % 4]})`, flexShrink: 0 }} />
              <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.55 }}>{line}</div>
            </div>
          ))}
          <div style={{ padding: "14px 16px", borderRadius: 12, border: "1px solid rgba(251,191,36,0.2)", background: "rgba(251,191,36,0.04)", fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>
            💡 <strong style={{ color: "var(--text-1)" }}>Tip:</strong> Book the language test early: results take a few weeks, and many universities want the certificate by the application deadline.
          </div>
        </>
      </div>
    ),

    submit: (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Deadline banner */}
        <div style={{
          padding: "20px 22px", borderRadius: 14,
          border: `1px solid ${days !== null && days < 30 ? "rgba(248,113,113,0.4)" : "rgba(52,211,153,0.3)"}`,
          background: `${days !== null && days < 30 ? "rgba(248,113,113,0.06)" : "rgba(52,211,153,0.05)"}`,
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
        }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Application deadline</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.5px" }}>{deadline}</div>
            {resolved && (
              <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4, lineHeight: 1.4 }}>
                {resolved.fromProgramme
                  ? `For EU/EEA applicants to ${programme?.name ?? "this programme"}`
                  : "University's main deadline: some programmes may differ, check the programme's admission page"}
                {resolved.limitedPlaces && " · Limited places (numerus fixus)"}
              </div>
            )}
          </div>
          {days !== null && (
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: days < 30 ? "rgb(248,113,113)" : "rgb(52,211,153)", letterSpacing: "-1px" }}>{days}</div>
              <div style={{ fontWeight: 700, fontSize: 11, color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>DAYS LEFT</div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-1)" }}>How to submit</div>
          {[
            { num: "01", title: platform ? `Create your account on ${platform}` : "Create an account on the university's application portal", desc: platform ? `Applications to ${uni.name} go through ${platform}. The admission requirements list any extra step on the university's own portal.` : `Applications to ${uni.name} go through its own online portal, linked below.`, color: "96,165,250" },
            { num: "02", title: "Fill in your personal details", desc: "Your name, address, nationality, and secondary education details. Have your passport and diploma ready.", color: "96,165,250" },
            { num: "03", title: "Select your programme", desc: `Choose ${uni.name} → ${programme?.name ?? "your programme"}. Double-check the start date of the intake.`, color: "96,165,250" },
            { num: "04", title: "Upload all documents", desc: "Upload each required document as a PDF. Scans are fine — just make sure they're legible and complete.", color: "96,165,250" },
            { num: "05", title: "Pay the application fee (if any)", desc: "Some universities and platforms charge a fee (the admission requirements mention it where it applies); many public universities charge nothing.", color: "96,165,250" },
          ].map(({ num, title, desc, color }) => (
            <div key={num} style={{ display: "flex", gap: 14, padding: "14px 16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: `rgb(${color})`, flexShrink: 0, marginTop: 2 }}>{num}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)", marginBottom: 4 }}>{title}</div>
                <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.6 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        {meta?.applicationLink && (
          <a href={meta.applicationLink} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "14px 0", borderRadius: 12, background: "var(--text-1)", color: "var(--bg)", fontSize: 14, fontWeight: 700, textDecoration: "none", transition: "opacity 0.15s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}>
            Apply on {uni.name} website →
          </a>
        )}
      </div>
    ),

    housing: (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ padding: "18px 20px", borderRadius: 14, border: "1px solid rgba(248,113,113,0.3)", background: "rgba(248,113,113,0.05)" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "rgb(248,113,113)", marginBottom: 6 }}>⚠️ Start housing NOW</div>
          <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.65 }}>
            Student housing in {uni.city} can be hard to find, and official student residences often have waiting lists. Start searching the moment you get your offer letter.
          </p>
        </div>
        {[
          { icon: "🏫", title: "University housing", desc: `Check ${uni.name}'s official student housing portal first. It's usually cheaper, safer, and easier for first-arrivals.`, color: "52,211,153" },
          ...(housingCity ? [{ icon: "🤝", title: "Find an apartment on 4UNI", desc: "Browse rooms and flats in the same city, filtered by budget and move-in date. We check every listing before it goes on the map.", color: "201,163,92", link: `/housing?city=${encodeURIComponent(housingCity)}` }] : []),
          { icon: "🏠", title: "Private platforms", desc: "HousingAnywhere and local Facebook groups everywhere; Kamernet in the Netherlands, WG-Gesucht in Germany and Austria. Never pay a deposit before viewing.", color: "96,165,250" },
        ].map(({ icon, title, desc, color, link }) => (
          <div key={title} style={{ display: "flex", gap: 14, padding: "16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
            <span style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)", marginBottom: 4 }}>{title}</div>
              <p style={{ fontSize: 13, color: "var(--text-2)", margin: "0 0 8px", lineHeight: 1.6 }}>{desc}</p>
              {link && <Link href={link} style={{ fontSize: 12, fontWeight: 700, color: `rgb(${color})`, textDecoration: "none" }}>Browse apartments →</Link>}
            </div>
          </div>
        ))}
        <div style={{ padding: "14px 16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)", fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>
          <strong style={{ color: "var(--text-1)" }}>Estimated costs in {uni.city}:</strong>{" "}
          {costs.living ? `${formatMoney(costs.living)}/month` : "Check university website"} including rent, food, transport and personal expenses.
        </div>
      </div>
    ),

    response: (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 4 }}>What happens next</div>
        {[
          { icon: "📧", title: "Confirmation email", desc: "You'll receive an automatic confirmation when your application is received. Check your spam folder." },
          { icon: "⏳", title: "Review period", desc: "Some systems publish all results on a fixed date (for example ranking numbers or national allocation rounds), others answer within a few weeks. The admission requirements give the dates where they are fixed." },
          { icon: "✅", title: "Conditional offer", desc: "If you are still in your final year, the offer is usually conditional: you confirm it with your final diploma and grades." },
          { icon: "🎓", title: "Enrolment", desc: "After accepting your offer, you'll receive enrolment instructions. Pay tuition and register at the student services office." },
          { icon: "🏠", title: "Practical tasks", desc: <>Register your address with the city, sort out health insurance and open a local bank account if needed. <Link href={chatHref(ask.practical)} style={INLINE_ASK_LINK}>The 4UNI assistant</Link> can guide you through each one.</> },
        ].map(({ icon, title, desc }) => (
          <div key={title} style={{ display: "flex", gap: 14, padding: "14px 16px", borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)" }}>
            <span style={{ fontSize: 20, flexShrink: 0, marginTop: 2 }}>{icon}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)", marginBottom: 4 }}>{title}</div>
              <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.6 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  };

  const stepKeys = STEPS.map(s => s.id);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Top bar */}
      {/* Padding, gaps and wrapping: .apply-topbar in globals.css. On a phone the
          deadline goes on a line of its own instead of running off the screen.
          The crumbs stay on one line: they shrink as a group, and only the
          university name gives way, cut with an ellipsis. */}
      <div className="apply-topbar" style={{ borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center" }}>
        <div className="apply-topbar-crumbs" style={{ display: "flex", alignItems: "center", flex: "1 1 auto", minWidth: 0 }}>
        <Link
          href="/apply"
          style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "color 0.15s", whiteSpace: "nowrap" }}
          onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-1)")}
          onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-3)")}
          title="Back to the university &amp; programme picker"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Apply Guide
        </Link>
        <span style={{ color: "var(--border)", fontSize: 14 }}>/</span>
        <Link
          href="/universities"
          // A long name is cut with an ellipsis rather than pushing the row wider.
          style={{ fontSize: 13, color: "var(--text-3)", textDecoration: "none", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
          onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-1)")}
          onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-3)")}
        >
          {uni.name}
        </Link>
        <span style={{ color: "var(--border)", fontSize: 14 }}>/</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-1)" }}>Apply</span>
        </div>
        <div className="apply-topbar-deadline" style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "var(--text-3)" }}>Deadline: <strong style={{ color: "var(--text-1)" }}>{deadline}</strong></span>
          {days !== null && (
            <span style={{ fontSize: 11, padding: "3px 9px", borderRadius: 5, fontFamily: "var(--font-mono)", fontWeight: 700, letterSpacing: "0.06em", background: days < 30 ? "rgba(248,113,113,0.12)" : "rgba(52,211,153,0.1)", border: days < 30 ? "1px solid rgba(248,113,113,0.3)" : "1px solid rgba(52,211,153,0.25)", color: days < 30 ? "rgb(248,113,113)" : "rgb(52,211,153)" }}>
              {days}d left
            </span>
          )}
        </div>
      </div>

      {/* 3-column resizable layout */}
      <div style={{ height: "calc(100vh - 57px)" }}>
      <ApplyPageLayout
        storageKey="apply-layout-v1"
        left={
        /* ── LEFT: Sidebar checklist ── */
        <div style={{ borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden", height: "100%" }}>
          {/* University header */}
          <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{uni.flag}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.3px", lineHeight: 1.25 }}>{uni.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 3 }}>{uni.city} · {uni.country}</div>
          </div>

          {/* Progress */}
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Progress</span>
              <span style={{ fontWeight: 700, fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>{checkedSteps.size}/{STEPS.length}</span>
            </div>
            <div style={{ height: 3, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(checkedSteps.size / STEPS.length) * 100}%`, background: "rgb(52,211,153)", borderRadius: 2, transition: "width 0.4s ease" }} />
            </div>
          </div>

          {/* Steps */}
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 10px" }}>
            {STEPS.map((s, i) => {
              const isActive = activeStep === i;
              const isDone = checkedSteps.has(i);
              return (
                <div
                  key={s.id}
                  onClick={() => setActiveStep(i)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                    borderRadius: 10, cursor: "pointer", marginBottom: 2,
                    background: isActive ? "rgba(255,255,255,0.07)" : "transparent",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)"; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
                >
                  {/* Check / step icon */}
                  <div
                    onClick={e => { e.stopPropagation(); setCheckedSteps(prev => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; }); }}
                    style={{
                      width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                      border: isDone ? "1px solid rgba(52,211,153,0.5)" : isActive ? "1px solid rgba(255,255,255,0.3)" : "1px solid var(--border)",
                      background: isDone ? "rgba(52,211,153,0.12)" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: isDone ? "rgb(52,211,153)" : isActive ? "var(--text-1)" : "var(--text-3)",
                      transition: "all 0.15s", cursor: "pointer",
                    }}
                  >
                    {isDone
                      ? <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      : s.icon
                    }
                  </div>
                  <span style={{ fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? "var(--text-1)" : isDone ? "var(--text-3)" : "var(--text-2)", transition: "color 0.15s", textDecoration: isDone ? "line-through" : "none", opacity: isDone ? 0.6 : 1 }}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div style={{ padding: "16px", borderTop: "1px solid var(--border)" }}>
            {meta?.applicationLink ? (
              <a href={meta.applicationLink} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", padding: "11px 0", borderRadius: 10, background: "var(--text-1)", color: "var(--bg)", fontSize: 13, fontWeight: 700, textDecoration: "none", textAlign: "center", boxSizing: "border-box", transition: "opacity 0.15s" }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}>
                Apply now →
              </a>
            ) : (
              <a href={uni.website} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", padding: "11px 0", borderRadius: 10, background: "var(--text-1)", color: "var(--bg)", fontSize: 13, fontWeight: 700, textDecoration: "none", textAlign: "center", boxSizing: "border-box" }}>
                Visit website →
              </a>
            )}
          </div>
        </div>
        }
        center={
          <div style={{ overflowY: "auto", height: "100%", padding: "32px 40px" }}>
            <div style={{ maxWidth: 680 }}>
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontWeight: 700, fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-3)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>
                  Step {activeStep + 1} of {STEPS.length}
                </div>
                <h1 style={{ fontSize: 26, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.6px", margin: "0 0 6px" }}>
                  {STEPS[activeStep].label}
                </h1>
                <div style={{ height: 1, background: "var(--border)", marginTop: 20 }} />
              </div>

              {CONTENT[stepKeys[activeStep]]}

              {/* Step navigation */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
                {activeStep > 0 ? (
                  <button onClick={() => setActiveStep(s => s - 1)} style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 18px", cursor: "pointer", color: "var(--text-2)", fontSize: 13, fontWeight: 600, fontFamily: "inherit", transition: "border-color 0.15s, color 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = "var(--text-1)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}>
                    ← Previous
                  </button>
                ) : <div />}
                {activeStep < STEPS.length - 1 && (
                  <button onClick={() => { setCheckedSteps(prev => { const n = new Set(prev); n.add(activeStep); return n; }); setActiveStep(s => s + 1); }} style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--text-1)", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", color: "var(--bg)", fontSize: 13, fontWeight: 700, fontFamily: "inherit", transition: "opacity 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                    onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                    Mark done & continue →
                  </button>
                )}
              </div>
            </div>
          </div>
        }
        right={
          <div style={{ borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden", height: "100%", background: "rgba(255,255,255,0.01)" }}>
            <AskAssistantCard uniName={uni.name} city={uni.city} ask={ask} />
          </div>
        }
      />
      </div>
    </div>
  );
}
