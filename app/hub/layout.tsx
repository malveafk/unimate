import type { Metadata } from "next";

// /hub shows the chat, the university list and the news again on one page, and
// nothing on the site links to it. It stays out of search results and out of
// app/sitemap.ts, so it does not compete with the pages it repeats.
export const metadata: Metadata = {
  title: "Hub",
  description: "Universities, student news and the AI assistant on one page.",
  robots: { index: false },
};

export default function HubLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
