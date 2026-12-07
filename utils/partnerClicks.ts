// Clicks that send a student to a housing partner's website or WhatsApp.
//
// Counted so the owners can tell each partner how many students 4UNI sends to
// it. The browser reports a click to POST /api/partner-click, which writes one
// row to `partner_clicks` (supabase/migrations/20261207094500_partner_clicks.sql).
// Nothing about the visitor is stored: only partner, placement, city, listing.
//
// This file has no server imports, so both the browser (trackPartnerClick) and
// the API route (parsePartnerClick) use it.

import { PARTNER_THEMES } from "../app/data/housing-partners";

// banner   = the partner box at the bottom of /housing
// listing  = "View full listing" on one of the partner's listings
// whatsapp = "Chat on WhatsApp" on one of the partner's listings
export const PARTNER_CLICK_PLACEMENTS = ["banner", "listing", "whatsapp"] as const;
export type PartnerClickPlacement = (typeof PARTNER_CLICK_PLACEMENTS)[number];

export type PartnerClick = {
  partner: string;            // a key of PARTNER_THEMES, e.g. "clubhouse"
  placement: PartnerClickPlacement;
  city?: string;
  listingId?: string;
};

// The same limits as the CHECK constraints on the table.
const MAX_CITY = 60;
const MAX_LISTING_ID = 64;

function optionalText(value: unknown, max: number): string | undefined | null {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string" || value.length > max) return null;
  return value;
}

// Turns an untrusted request body into a click, or null when anything in it is
// off. Strict on purpose: the counts are shown to partners, so a row that the
// site itself could not have sent must not get in.
export function parsePartnerClick(body: unknown): PartnerClick | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
  const b = body as Record<string, unknown>;

  if (typeof b.partner !== "string" || !Object.hasOwn(PARTNER_THEMES, b.partner)) return null;
  if (!(PARTNER_CLICK_PLACEMENTS as readonly unknown[]).includes(b.placement)) return null;

  const city = optionalText(b.city, MAX_CITY);
  const listingId = optionalText(b.listingId, MAX_LISTING_ID);
  if (city === null || listingId === null) return null;

  return { partner: b.partner, placement: b.placement as PartnerClickPlacement, city, listingId };
}

// Reports a click from the browser. Fire and forget: it never delays or blocks
// the navigation. sendBeacon is made for exactly this (the request survives the
// page being left); fetch with keepalive is the fallback.
export function trackPartnerClick(click: PartnerClick): void {
  try {
    const body = JSON.stringify(click);
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      if (navigator.sendBeacon("/api/partner-click", new Blob([body], { type: "application/json" }))) return;
    }
    void fetch("/api/partner-click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Counting must never break the link.
  }
}

// Props for an <a> that leads to a partner: counts a left click and a middle
// click (open in a new tab). A right click followed by "Open in new tab" from
// the browser menu is not seen by the page and is not counted.
export function partnerLinkHandlers(click: PartnerClick) {
  return {
    onClick: () => trackPartnerClick(click),
    onAuxClick: (e: { button: number }) => {
      if (e.button === 1) trackPartnerClick(click);
    },
  };
}
