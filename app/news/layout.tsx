import type { Metadata } from "next";

// The news list is a Client Component and cannot export metadata, so this
// layout carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: {
    default: "Student news",
    // Repeated from the root layout: a layout that sets a title resets the
    // template for the pages below it (the articles, /news/<id>).
    template: "%s — 4UNI",
  },
  description:
    "News for students who want to study in Europe: admissions, tuition fees, scholarships, grants and housing. Filter by country and by topic.",
  // Inherited by the pages below: each article sets its own.
  alternates: { canonical: "/news" },
};

export default function NewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
