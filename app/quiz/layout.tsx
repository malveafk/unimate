import type { Metadata } from "next";

// The page is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: {
    default: "University quiz",
    // Repeated from the root layout: a layout that sets a title resets the
    // template for the pages below it (/quiz/result).
    template: "%s — 4UNI",
  },
  description:
    "Answer a few questions about your interests, how you like to study, your budget and the city you want, and see which universities in Europe fit you.",
  // Inherited by the pages below: /quiz/result/layout.tsx removes it again.
  alternates: { canonical: "/quiz" },
};

export default function QuizLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
