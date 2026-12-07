// Partner click counting (utils/partnerClicks.ts, POST /api/partner-click).
//
//   npm test
//
// The counts are shown to the housing partners, so what matters is that only
// a click the site itself could have sent gets in: a known partner, a known
// placement, short optional text, and nothing that identifies the visitor.

import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePartnerClick } from "../utils/partnerClicks";

test("the three placements the site sends are accepted", () => {
  assert.deepEqual(parsePartnerClick({ partner: "clubhouse", placement: "banner", city: "Madrid" }),
    { partner: "clubhouse", placement: "banner", city: "Madrid", listingId: undefined });
  assert.deepEqual(parsePartnerClick({ partner: "helphousing", placement: "listing", city: "Milan", listingId: "abc-123" }),
    { partner: "helphousing", placement: "listing", city: "Milan", listingId: "abc-123" });
  assert.deepEqual(parsePartnerClick({ partner: "placetostay", placement: "whatsapp", listingId: "x" }),
    { partner: "placetostay", placement: "whatsapp", city: undefined, listingId: "x" });
});

test("a banner click with no city selected is accepted", () => {
  assert.deepEqual(parsePartnerClick({ partner: "clubhouse", placement: "banner" }),
    { partner: "clubhouse", placement: "banner", city: undefined, listingId: undefined });
  assert.deepEqual(parsePartnerClick({ partner: "clubhouse", placement: "banner", city: "" }),
    { partner: "clubhouse", placement: "banner", city: undefined, listingId: undefined });
});

test("unknown partners and placements are refused", () => {
  assert.equal(parsePartnerClick({ partner: "spotahome", placement: "banner" }), null);
  assert.equal(parsePartnerClick({ partner: "ClubHouse", placement: "banner" }), null);
  assert.equal(parsePartnerClick({ partner: "clubhouse", placement: "email" }), null);
  // Inherited object keys are not partners.
  assert.equal(parsePartnerClick({ partner: "toString", placement: "banner" }), null);
  assert.equal(parsePartnerClick({ partner: "__proto__", placement: "banner" }), null);
});

test("anything that is not a click object is refused", () => {
  for (const body of [null, undefined, "clubhouse", 42, [], ["clubhouse", "banner"]]) {
    assert.equal(parsePartnerClick(body), null);
  }
  assert.equal(parsePartnerClick({ placement: "banner" }), null);
  assert.equal(parsePartnerClick({ partner: "clubhouse" }), null);
});

test("over-long or non-text city and listing are refused, not cut", () => {
  assert.equal(parsePartnerClick({ partner: "clubhouse", placement: "banner", city: "x".repeat(61) }), null);
  assert.equal(parsePartnerClick({ partner: "clubhouse", placement: "listing", listingId: "x".repeat(65) }), null);
  assert.equal(parsePartnerClick({ partner: "clubhouse", placement: "banner", city: 7 }), null);
  assert.equal(parsePartnerClick({ partner: "clubhouse", placement: "listing", listingId: { id: 1 } }), null);
  assert.ok(parsePartnerClick({ partner: "clubhouse", placement: "banner", city: "x".repeat(60) }));
});

test("extra fields never reach the row", () => {
  const click = parsePartnerClick({ partner: "clubhouse", placement: "banner", ip: "1.2.3.4", userId: "u1", email: "a@b.c" });
  assert.deepEqual(Object.keys(click ?? {}).sort(), ["city", "listingId", "partner", "placement"]);
});
