"use client";

import { useState } from "react";

// Shows the first few lines of a long text with a "Read more" button.
// Short texts are shown in full, without a button.
export default function ReadMore({ text, lines = 3, threshold = 260 }: { text: string; lines?: number; threshold?: number }) {
  const [open, setOpen] = useState(false);
  const long = text.length > threshold;

  return (
    <div>
      <p
        className="text-zinc-300 text-lg leading-relaxed max-w-3xl"
        style={!open && long ? {
          display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden", margin: 0,
        } : { margin: 0 }}
      >
        {text}
      </p>
      {long && (
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          className="mt-3 text-sm font-semibold"
          style={{ color: "var(--accent)", background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "inherit" }}
        >
          {open ? "Show less ↑" : "Read more ↓"}
        </button>
      )}
    </div>
  );
}
