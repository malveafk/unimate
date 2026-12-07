"use client";

import { useEffect, useState } from "react";

// "⏳ 43 days left" for an application deadline.
//
// Only confirmed dates ("15 January 2027") get a countdown; estimates such as
// "Expected June 2027" have no exact day, so they show nothing here. The
// number is worked out in the browser after the page loads: the pages are built
// ahead of time, and a count computed at build time would be stale the next day.

export function daysUntilDeadline(deadline: string, now: number = Date.now()): number | null {
  if (!/^\d{1,2} [A-Z][a-z]+ \d{4}$/.test(deadline)) return null;
  const d = new Date(`${deadline} 23:59:59`);
  if (isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - now) / 86_400_000);
}

export function urgencyRgb(days: number): string {
  if (days < 0) return "150,150,150";   // passed
  if (days <= 14) return "248,113,113";  // red
  if (days <= 45) return "251,146,60";   // orange
  return "52,211,153";                   // green
}

export default function DeadlineCountdown({ deadline, compact = false }: { deadline: string; compact?: boolean }) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setDays(daysUntilDeadline(deadline));
    update();
    // Refresh once an hour, so a tab left open overnight stays right.
    const t = setInterval(update, 3_600_000);
    return () => clearInterval(t);
  }, [deadline]);

  if (days === null) return null;
  const rgb = urgencyRgb(days);
  const text =
    days < 0 ? "Deadline passed"
    : days === 0 ? "Closes today"
    : days === 1 ? (compact ? "1 day left" : "Closes tomorrow")
    : compact ? `${days}d left` : `${days} days left`;

  return (
    <span
      title={days >= 0 ? `Applications close on ${deadline}` : `The ${deadline} deadline has passed`}
      style={{
        display: "inline-flex", alignItems: "center", gap: 5, whiteSpace: "nowrap",
        fontSize: compact ? 10.5 : 12, fontWeight: 700,
        padding: compact ? "2px 7px" : "4px 10px", borderRadius: 999,
        color: `rgb(${rgb})`, background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.32)`,
      }}
    >
      {days >= 0 && <span aria-hidden>⏳</span>}
      {text}
    </span>
  );
}
