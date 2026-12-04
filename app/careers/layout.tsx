import type { Metadata } from "next";

// The page is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: "Career outcomes",
  description:
    "Pick a field or a programme and see the jobs graduates do, the employers that hire them and the careers the degree can lead to.",
  // The page also opens as /careers?uni=...&programme=...: one page, one URL.
  alternates: { canonical: "/careers" },
};

export default function CareersLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
