import type { Metadata } from "next";

// Covers every page under /auth (the expired-link page, the password reset).
// They are reached from links in our emails and must not appear in search
// results.
export const metadata: Metadata = {
  title: {
    default: "Account access",
    // Repeated from the root layout: a layout that sets a title resets the
    // template for the pages below it.
    template: "%s — 4UNI",
  },
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
