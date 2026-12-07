import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
// Vercel Web Analytics: page views only, no third-party cookies, visitors
// counted by a hash that Vercel discards after 24 hours. The script and its
// intake are served from this site's own origin, so the CSP in next.config.ts
// ('self') already allows them. It does nothing until Web Analytics is turned
// on for the project in the Vercel dashboard. Described in app/privacy.
import { Analytics } from "@vercel/analytics/next";
import Navbar from "./components/Navbar";
import TopBar from "./components/TopBar";
import { PageTransitionProvider } from "./components/PageTransition";
import { MainWrapper } from "./components/MainWrapper";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

// The origin every absolute URL the site prints about itself is built on:
// canonical links and Open Graph tags here, and the same line is repeated in
// app/sitemap.ts and app/robots.ts. NEXT_PUBLIC_SITE_URL lets another
// deployment name its own host; unset or empty, it is the production domain.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.4uni.online";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // The home page, and any page that sets no title of its own.
    default: "4UNI — Study Abroad Assistant",
    // Pages give only their own name ("About us"); the site name is added here,
    // once. A layout that has pages below it and sets a title must repeat this
    // template, or the pages below it lose the suffix.
    template: "%s — 4UNI",
  },
  description:
    "Compare universities across Europe by tuition, living costs and programmes, find student housing and ask an AI assistant about studying abroad.",
  // No title, description, url or canonical here on purpose. Next.js fills the
  // Open Graph and Twitter title and description from each page's own, while a
  // URL written here would be inherited by every page that does not set one.
  openGraph: {
    siteName: "4UNI",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${mono.variable}`}>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)", color: "var(--text-1)", paddingTop: 36 }}>
        <PageTransitionProvider>
          <TopBar />
          <Navbar />
          <MainWrapper>
            {children}
          </MainWrapper>
          <footer style={{
          position: "relative",
          zIndex: 10,
          borderTop: "1px solid var(--border)",
          padding: "28px 32px",
          background: "var(--bg)",
        }}>
          <div style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: "var(--text-1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "var(--bg)" }}>4</div>
              <span style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 500 }}>© 2026 4UNI</span>
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              <Link href="/about" className="footer-link">About us</Link>
              <Link href="/contact" className="footer-link">Contact</Link>
              {[
                { label: "Privacy", href: "/privacy" },
                { label: "Terms", href: "/terms" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="footer-link">{l.label}</a>
              ))}
            </div>
          </div>
        </footer>
        </PageTransitionProvider>
        <Analytics />
      </body>
    </html>
  );
}
