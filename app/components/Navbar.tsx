"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { TransitionLink, usePageTransition } from "./PageTransition";
import { createClient } from "@/utils/supabase/client";
import AuthModal from "./AuthModal";
import AccountIcon from "./AccountIcon";
import type { User } from "@supabase/supabase-js";

type NavChild = { href: string; label: string; desc: string };

type NavSection = {
  href?: string;
  label: string;
  desc: string;
  accentRgb: string;
  children?: NavChild[];
};

const SECTIONS: NavSection[] = [
  {
    href: "/news",
    label: "News",
    desc: "Latest admissions, scholarships and visa news curated for students moving to Europe.",
    accentRgb: "201,163,92",
  },
  {
    label: "Universities",
    desc: "Everything about universities — browse them all, or get guided through applying.",
    accentRgb: "52,211,153",
    children: [
      {
        href: "/universities",
        label: "All Universities",
        desc: "Browse and filter universities across Europe by country, tuition and faculty.",
      },
      {
        href: "/apply",
        label: "Apply Guide",
        desc: "Pick your university and programme and get a step-by-step guide to actually applying.",
      },
      {
        href: "/compare",
        label: "Compare",
        desc: "Place universities side-by-side to compare costs, programmes and living expenses.",
      },
      {
        href: "/careers",
        label: "Career Outcomes",
        desc: "See where each degree leads: the roles graduates hold, who hires them and realistic career paths.",
      },
      {
        href: "/quiz",
        label: "Find Your Match",
        desc: "Not sure where to start? Answer a few questions and see which universities and fields fit you.",
      },
    ],
  },
  {
    label: "Housing",
    desc: "Find apartments across Europe — filtered by city, budget and move-in date.",
    accentRgb: "96,165,250",
    children: [
      {
        href: "/housing",
        label: "Apartments",
        desc: "Rooms and flats listed across European student cities, filtered by budget and move-in date.",
      },
      {
        href: "/housing/post-listing",
        label: "List an apartment",
        desc: "Have a place to rent? Email us the details and we'll publish it on the map.",
      },
    ],
  },
  {
    href: "/chat",
    label: "Chat AI",
    desc: "Your personal AI assistant — ask anything about studying abroad in Europe.",
    accentRgb: "201,163,92",
  },
];

// ─── Nav row item ───────────────────────────────────────────────────────────
function NavCard({ section, index, onNavigate }: { section: NavSection; index: number; onNavigate: (href: string) => void }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const rgb = section.accentRgb;
  const hasChildren = !!section.children?.length;

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.32, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={() => (hasChildren ? setExpanded(v => !v) : onNavigate(section.href!))}
        aria-expanded={hasChildren ? expanded : undefined}
        // Gap and padding: .nav-row in globals.css (smaller on a phone).
        className="nav-row"
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          background: "none",
          border: "none",
          borderBottom: "1px solid var(--border)",
          cursor: "pointer",
          textAlign: "left",
          fontFamily: "inherit",
          transition: "gap 0.2s ease",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Accent dot */}
        <span className="nav-row-dot" style={{ flexShrink: 0, display: "flex" }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%",
            background: hovered || expanded ? `rgb(${rgb})` : "var(--text-3)",
            transition: "background 0.2s",
          }} />
        </span>

        {/* Label */}
        <span style={{
          fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 800,
          color: hovered || expanded ? `rgb(${rgb})` : "var(--text-1)",
          letterSpacing: "-1.5px", lineHeight: 1,
          transition: "color 0.2s",
          flex: 1,
        }}>
          {section.label}
        </span>

        {/* Description — visible on hover, so not shown on a phone (no hover) */}
        <span className="nav-row-desc" style={{
          fontSize: 13, color: "var(--text-2)",
          lineHeight: 1.6, maxWidth: 260, textAlign: "right",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(12px)",
          transition: "opacity 0.2s, transform 0.2s",
        }}>
          {section.desc}
        </span>

        {/* Arrow — chevron for expandable rows */}
        <motion.span
          animate={hasChildren ? { rotate: expanded ? 90 : 0 } : { rotate: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 20,
            color: hovered || expanded ? `rgb(${rgb})` : "var(--text-3)",
            transition: "color 0.2s",
            flexShrink: 0,
            display: "block",
          }}
        >
          {hasChildren ? "\u203A" : "\u2192"}
        </motion.span>
      </button>

      {/* Sub-rows */}
      {hasChildren && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="children"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              {section.children!.map((child, ci) => (
                <NavSubCard
                  key={child.href}
                  child={child}
                  index={ci}
                  rgb={rgb}
                  onNavigate={onNavigate}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
}

// ─── Nav sub-row (nested under an expandable section) ──────────────────────
function NavSubCard({ child, index, rgb, onNavigate }: { child: NavChild; index: number; rgb: string; onNavigate: (href: string) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28, delay: 0.06 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={() => onNavigate(child.href)}
        // Gap and padding: .nav-subrow in globals.css (smaller on a phone).
        className="nav-subrow"
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          background: "none",
          border: "none",
          borderBottom: "1px solid var(--border)",
          cursor: "pointer",
          textAlign: "left",
          fontFamily: "inherit",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Branch tick */}
        <span style={{
          flexShrink: 0, width: 18, height: 1,
          background: hovered ? `rgb(${rgb})` : "var(--text-3)",
          opacity: hovered ? 1 : 0.5,
          transition: "background 0.2s, opacity 0.2s",
        }} />

        {/* Label */}
        <span style={{
          fontSize: "clamp(20px, 2.6vw, 30px)", fontWeight: 700,
          color: hovered ? `rgb(${rgb})` : "var(--text-2)",
          letterSpacing: "-0.6px", lineHeight: 1.1,
          transition: "color 0.2s",
          flex: 1,
        }}>
          {child.label}
        </span>

        {/* Description — visible on hover, so not shown on a phone (no hover) */}
        <span className="nav-row-desc" style={{
          fontSize: 12, color: "var(--text-2)",
          lineHeight: 1.6, maxWidth: 240, textAlign: "right",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(12px)",
          transition: "opacity 0.2s, transform 0.2s",
        }}>
          {child.desc}
        </span>

        {/* Arrow */}
        <span style={{
          fontSize: 16,
          color: hovered ? `rgb(${rgb})` : "var(--text-3)",
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "color 0.2s, transform 0.2s",
          flexShrink: 0,
        }}>{"\u2192"}</span>
      </button>
    </motion.div>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { go } = usePageTransition();
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();
  const pathname = usePathname();

  useEffect(() => {
    // If Supabase is unreachable (paused project, network blip, etc.) this
    // must not throw unhandled — that crashes the whole app, since Navbar
    // renders on every page. Fail safe: treat it as signed-out.
    supabase.auth.getUser()
      .then(({ data }) => setUser(data.user))
      .catch((error) => {
        console.warn("Failed to check auth session:", error instanceof Error ? error.message : error);
        setUser(null);
      });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  // Close when the route changes. Done while rendering, by comparing with the
  // path of the previous render, so the new page never paints with the menu
  // still open (an effect would close it one frame later).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);


  return (
    <>
      {/* ── Minimal top bar ─────────────────────────────────────── */}
      <nav
        // Side padding: .site-nav in globals.css (narrower on a phone).
        className="site-nav"
        style={{
          position: "sticky",
          top: 36,
          zIndex: 1000,
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: open ? "transparent" : "rgba(10,10,10,0.88)",
          backdropFilter: open ? "none" : "blur(16px)",
          WebkitBackdropFilter: open ? "none" : "blur(16px)",
          borderBottom: `1px solid ${open ? "transparent" : "var(--border)"}`,
          transition: "background 0.25s ease, border-color 0.25s ease",
        }}
      >
        {/* Logo */}
        <TransitionLink
          href="/"
          style={{
            display: "flex", alignItems: "center", gap: 10,
            textDecoration: "none", position: "relative", zIndex: 1001,
          }}
        >
          <div
            style={{
              width: 30, height: 30, borderRadius: 8,
              background: "var(--text-1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--bg)", fontWeight: 800, fontSize: 14, flexShrink: 0,
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1) rotate(-4deg)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "")}
          >
            4
          </div>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--text-1)", letterSpacing: "-0.3px" }}>
            4UNI
          </span>
        </TransitionLink>


        {/* Right side: account + menu */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, position: "relative", zIndex: 1001 }}>
          {user ? (
            // Sign out now lives on the account page, next to the other
            // account settings.
            <button
              onClick={() => go("/account")}
              aria-label="My account"
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "transparent",
                border: "1px solid var(--border)",
                borderRadius: 9, padding: "6px 14px 6px 8px",
                cursor: "pointer", color: "var(--text-2)",
                fontSize: 13, fontWeight: 500,
                fontFamily: "inherit", transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "var(--text-1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
            >
              <AccountIcon size={22} />
              Account
            </button>
          ) : (
            <button
              onClick={() => setAuthOpen(true)}
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                borderRadius: 9, padding: "7px 16px",
                cursor: "pointer", color: "var(--text-2)",
                fontSize: 13, fontWeight: 500,
                fontFamily: "inherit", transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "var(--text-1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
            >
              Sign in
            </button>
          )}

          {/* Menu toggle */}
          <button
          onClick={() => setOpen(v => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          style={{
            position: "relative", zIndex: 1001,
            display: "flex", alignItems: "center", gap: 10,
            background: "transparent",
            border: `1px solid ${open ? "rgba(255,255,255,0.14)" : "var(--border)"}`,
            borderRadius: 9, padding: "7px 16px",
            cursor: "pointer",
            color: open ? "var(--text-1)" : "var(--text-2)",
            fontSize: 13, fontWeight: 500,
            fontFamily: "inherit",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
            e.currentTarget.style.color = "var(--text-1)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = open ? "rgba(255,255,255,0.14)" : "var(--border)";
            e.currentTarget.style.color = open ? "var(--text-1)" : "var(--text-2)";
          }}
        >
          {/* Hamburger icon */}
          <div style={{ width: 18, height: 13, position: "relative", flexShrink: 0 }}>
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute", top: 0, left: 0, right: 0,
                height: 1.5, background: "currentColor", borderRadius: 1,
                transformOrigin: "center", display: "block",
              }}
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.5 : 1 }}
              transition={{ duration: 0.18 }}
              style={{
                position: "absolute", top: 5.5, left: 0, right: 0,
                height: 1.5, background: "currentColor", borderRadius: 1,
                display: "block",
              }}
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                height: 1.5, background: "currentColor", borderRadius: 1,
                transformOrigin: "center", display: "block",
              }}
            />
          </div>

          {/* Label */}
          <motion.span
            key={open ? "close" : "menu"}
            initial={{ opacity: 0, y: open ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
          >
            {open ? "Close" : "Menu"}
          </motion.span>
          </button>
        </div>
      </nav>

      {/* ── Full-screen navigation overlay ──────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            // Padding and vertical alignment: .nav-overlay in globals.css. On a
            // phone the list starts under the top bars instead of being centred,
            // because a centred list taller than the screen loses its top.
            className="nav-overlay"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 999,
              background: "rgba(6,6,6,0.97)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              display: "flex",
              flexDirection: "column",
              overflowX: "hidden",
              overflowY: "auto",
            }}
          >
            <div style={{ maxWidth: 1000, width: "100%", margin: "0 auto" }}>
              {/* Label */}
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.04 }}
                style={{
                  fontSize: 13,
                  color: "var(--text-3)", margin: "0 0 8px",
                }}
              >
                Where to?
              </motion.p>

              {/* Nav rows */}
              <div>
                {SECTIONS.map((section, i) => (
                  <NavCard
                    key={section.href ?? section.label}
                    section={section}
                    index={i}
                    onNavigate={(href) => {
                      setOpen(false);
                      go(href);
                    }}
                  />
                ))}
              </div>

              {/* ESC hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.38 }}
                // A phone has no Esc key: hidden there (globals.css).
                className="nav-esc-hint"
                style={{
                  marginTop: 32,
                  fontSize: 12,
                  color: "var(--text-3)",
                }}
              >
                Press Esc to close
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
