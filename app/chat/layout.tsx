import type { Metadata } from "next";

// The page is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: "AI assistant",
  description:
    "Ask the 4UNI AI assistant about studying abroad in Europe: universities, financial aid, housing, applications and paperwork.",
  // "Ask AI" links open /chat?q=... and /chat?news=...: one page, one URL.
  alternates: { canonical: "/chat" },
};

export default function ChatLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
