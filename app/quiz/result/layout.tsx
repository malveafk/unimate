import type { Metadata } from "next";

// The result is personal and is rebuilt from the query string
// (/quiz/result?top=...&fac=...): there is nothing here for a search engine.
export const metadata: Metadata = {
  title: "Your quiz result",
  robots: { index: false },
  // Drops the canonical inherited from app/quiz/layout.tsx: this page is not
  // a copy of /quiz.
  alternates: {},
};

export default function QuizResultLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
