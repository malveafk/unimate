import type { Metadata } from "next";

// The page is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: "Compare universities",
  description:
    "Put two universities side by side: tuition, living costs, languages, strengths, deadlines and scholarships. You can compare their programmes too.",
  alternates: { canonical: "/compare" },
};

export default function CompareLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
