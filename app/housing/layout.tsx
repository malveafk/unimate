import type { Metadata } from "next";

// The page is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
export const metadata: Metadata = {
  title: {
    default: "Student housing",
    // Repeated from the root layout: a layout that sets a title resets the
    // template for the pages below it (/housing/post-listing).
    template: "%s — 4UNI",
  },
  description:
    "Browse student rooms and apartments from our partner providers in European cities, on a list and on a map. Filter by city, budget and move-in date.",
  // Inherited by the pages below: /housing/post-listing sets its own.
  alternates: { canonical: "/housing" },
};

export default function HousingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
