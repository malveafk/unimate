import type { Metadata } from "next";

// The list is a Client Component and cannot export metadata, so this layout
// carries it. It adds nothing around the page.
//
// Everything here is also the fallback for the pages below (/universities/<id>,
// /universities/<id>/<programme>, /universities/<id>/apply), which set their
// own title and description. That is why there is no canonical: it would
// declare each of those pages a copy of the list.
export const metadata: Metadata = {
  title: {
    default: "Universities in Europe",
    // Repeated from the root layout: a layout that sets a title resets the
    // template for the pages below it.
    template: "%s — 4UNI",
  },
  description:
    "Browse universities across Europe. Search by name, city or subject and filter by tuition, living costs and application deadline.",
};

export default function UniversitiesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
