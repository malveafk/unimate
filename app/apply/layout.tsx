import type { Metadata } from "next";

// The page is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: "Application guide",
  description:
    "Pick a university and a programme and get a step-by-step application guide: eligibility, documents, language proof, deadlines and housing.",
  alternates: { canonical: "/apply" },
};

export default function ApplyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
