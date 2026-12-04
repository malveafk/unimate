import type { Metadata } from "next";

// Only here to give /about its own title and description, like the layouts
// of the other routes. It adds nothing around the page.
export const metadata: Metadata = {
  title: "About us",
  description:
    "4UNI is made by students, for students: one place to find a university in Europe and somewhere to live, with no sponsored rankings.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
