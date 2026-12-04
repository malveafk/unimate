// The "LOWEST" / "CHEAPER" badge of the Compare Page (audit, December 2026: the
// badge went to the wrong university).
//
//   npm test
//
// The page used to take the lowest NUMBER after throwing away the zeros, so a
// free university lost to a paid one, a missing figure counted as zero, and
// £28,100 beat €29,000. What matters here is not the arithmetic but the claim
// the page makes to a student: a green badge says "this one costs less". Each
// case below is a pair where that claim was, or could be, false.

import { test } from "node:test";
import assert from "node:assert/strict";
import { compareCosts } from "../utils/compareCosts";
import { getUniversityCosts, inEuro, EUR_PER, EUR_PER_DATE, type Currency, type Money } from "../utils/universityCosts";

const money = (currency: Currency, min: number, max = min): Money => ({ min, max, currency });
const eur = (min: number, max?: number) => money("EUR", min, max);
const gbp = (min: number, max?: number) => money("GBP", min, max);
const chf = (min: number, max?: number) => money("CHF", min, max);
const FREE = eur(0);

test("free against paid: free gets the badge, on either side", () => {
  // The case from the audit: Copenhagen (free) against Maastricht (€2,771).
  assert.equal(compareCosts([FREE, eur(2771)]).best, 0);
  assert.equal(compareCosts([eur(2771), FREE]).best, 1);
});

test("free also beats a fee that only starts at zero", () => {
  // KTH (free) against Bocconi (€0–€17,700, by family income).
  assert.equal(compareCosts([FREE, eur(0, 17700)]).best, 0);
  assert.equal(compareCosts([eur(0, 17700), FREE]).best, 1);
});

test("a missing figure never wins and is never zero", () => {
  // One figure only: nothing to compare with, so no badge. The figure that is
  // there still gets its bar; the missing one gets none.
  assert.deepEqual(compareCosts([null, eur(2771)]), { best: null, acrossCurrencies: false, bars: [null, 1] });
  assert.deepEqual(compareCosts([eur(2771), null]), { best: null, acrossCurrencies: false, bars: [1, null] });
  // Missing is not free: with "?? 0" this pair was a tie between two zeros.
  assert.deepEqual(compareCosts([null, FREE]), { best: null, acrossCurrencies: false, bars: [null, 0] });
});

test("both missing, or nothing selected: no badge, no bars", () => {
  assert.deepEqual(compareCosts([null, null]), { best: null, acrossCurrencies: false, bars: [null, null] });
  assert.deepEqual(compareCosts([]), { best: null, acrossCurrencies: false, bars: [] });
});

test("a tie gets no badge", () => {
  assert.equal(compareCosts([eur(2771), eur(2771)]).best, null);
  assert.equal(compareCosts([eur(900, 1200), eur(900, 1200)]).best, null);
  assert.equal(compareCosts([FREE, FREE]).best, null);
  // Free is free in every currency.
  assert.equal(compareCosts([FREE, gbp(0)]).best, null);
});

test("pounds against euro: the amounts are compared, not the bare numbers", () => {
  // Surrey's upper fee against IE's: 28100 < 29000 as numbers, but £28,100 is
  // the larger amount. This is the pair the old page got wrong.
  assert.ok(28100 < 29000 && inEuro(gbp(28100)).max > 29000, "the rates no longer make this pair disagree");
  const single = compareCosts([gbp(28100), eur(29000)]);
  assert.equal(single.best, 1);
  assert.equal(single.acrossCurrencies, true);
  // The same two universities with their full ranges, and the other way round.
  assert.equal(compareCosts([gbp(22700, 28100), eur(26500, 29000)]).best, 1);
  assert.equal(compareCosts([eur(26500, 29000), gbp(22700, 28100)]).best, 0);
  // Monthly living costs go through the same function: £1,203 against €1,300.
  assert.ok(1203 < 1300 && inEuro(gbp(1203)).max > 1300, "the rates no longer make this pair disagree");
  assert.equal(compareCosts([gbp(1203), eur(1300)]).best, 1);
});

test("francs against euro", () => {
  // CHF 1,460 (ETH, EPFL) against €1,500: lower as a number, higher as an amount.
  assert.ok(1460 < 1500 && inEuro(chf(1460)).max > 1500, "the rates no longer make this pair disagree");
  const close = compareCosts([chf(1460), eur(1500)]);
  assert.equal(close.best, 1);
  assert.equal(close.acrossCurrencies, true);
  // And when the franc figure really is lower, it wins.
  assert.equal(compareCosts([chf(1000), eur(2771)]).best, 0);
  assert.equal(compareCosts([chf(1460), gbp(28100)]).best, 0);
});

test("acrossCurrencies is true only when the result depends on a rate", () => {
  // Same currency on both sides, euro or not: no rate involved.
  assert.equal(compareCosts([eur(2771), eur(29000)]).acrossCurrencies, false);
  const pounds = compareCosts([gbp(900), gbp(1100)]);
  assert.equal(pounds.best, 0);
  assert.equal(pounds.acrossCurrencies, false);
  // Free against pounds: zero is zero at any rate, so this is exact.
  assert.deepEqual(compareCosts([FREE, gbp(28100)]), { best: 0, acrossCurrencies: false, bars: [0, 1] });
  // A range that starts at zero still has an upper end in its own currency.
  assert.equal(compareCosts([eur(0, 17700), gbp(28100)]).acrossCurrencies, true);
  // Different currencies but one side missing: nothing was compared.
  assert.equal(compareCosts([null, gbp(28100)]).acrossCurrencies, false);
});

test("ranges: the badge needs the lower figure at both ends", () => {
  // Lower at both ends.
  assert.equal(compareCosts([eur(650, 900), eur(700, 1000)]).best, 0);
  // Same upper end, lower start (or the reverse): still lower, not a tie.
  assert.equal(compareCosts([eur(0, 1000), eur(500, 1000)]).best, 0);
  assert.equal(compareCosts([eur(500, 1200), eur(500, 1000)]).best, 1);
  // The ranges cross: Maastricht €2,771 against Sapienza €156–€2,924. The old
  // rule (lowest upper end) called Maastricht the lowest; most students pay
  // less at Sapienza. Nobody gets the badge.
  assert.equal(compareCosts([eur(2771), eur(156, 2924)]).best, null);
  assert.equal(compareCosts([eur(156, 2924), eur(2771)]).best, null);
  // Living costs: €1,462 against €900–€1,500.
  assert.equal(compareCosts([eur(1462), eur(900, 1500)]).best, null);
});

test("three columns (the page shows two today; the rule does not depend on it)", () => {
  assert.equal(compareCosts([eur(2771), FREE, gbp(28100)]).best, 1);
  assert.equal(compareCosts([gbp(28100), eur(29000), eur(2771)]).best, 2);
  // The lowest figure is shared: no badge, even though the third is higher.
  assert.equal(compareCosts([FREE, FREE, eur(2771)]).best, null);
  assert.equal(compareCosts([eur(2771), eur(29000), eur(2771)]).best, null);
  // A missing column in the middle is skipped, not counted as zero.
  assert.deepEqual(compareCosts([eur(2771), null, eur(29000)]), { best: 0, acrossCurrencies: false, bars: [2771 / 29000, null, 1] });
  // Lower than one, crossing the other: not the lowest of the three.
  assert.equal(compareCosts([eur(2771), eur(156, 2924), eur(29000)]).best, null);
  // Free still exact with a pound and a euro figure next to it, but those two
  // bars are on a converted scale, so the row says so.
  assert.equal(compareCosts([FREE, gbp(28100), eur(29000)]).acrossCurrencies, true);
});

test("bars are drawn on one euro scale", () => {
  // The old page drew £28,100 shorter than €29,000. It is the longer one.
  const { bars } = compareCosts([gbp(28100), eur(29000)]);
  assert.equal(bars[0], 1);
  assert.equal(bars[1], 29000 / inEuro(gbp(28100)).max);
  assert.ok(bars[1] !== null && bars[1] < 1);
  // A bar shows the upper end of a range.
  assert.deepEqual(compareCosts([eur(0, 17700), eur(26500, 29000)]).bars, [17700 / 29000, 1]);
  // All free: empty bars, no division by zero.
  assert.deepEqual(compareCosts([FREE, FREE]).bars, [0, 0]);
  // One university selected: its bar is full, as before.
  assert.deepEqual(compareCosts([eur(2771), null]).bars, [1, null]);
});

test("the figures passed in are left as they were", () => {
  const figures = [gbp(22700, 28100), null, eur(26500, 29000)];
  const before = structuredClone(figures);
  compareCosts(figures);
  assert.deepEqual(figures, before);
});

test("from the catalogue strings to the badge, the way the page does it", () => {
  // Strings as they were in app/data/universities.ts on the day of the audit.
  const tuitionOf = (tuition: string) => getUniversityCosts({ tuition, livingCost: "" }).tuition;
  const copenhagen = tuitionOf("Free for EU/EEA students, 2027-28");
  const maastricht = tuitionOf("€2,771/year, 2027-28");
  const bocconi = tuitionOf("€0–€17,700/year, 2027-28 (full fee €17,700; can be reduced or free through Bocconi4Access if family income is low)");
  const surrey = tuitionOf("£22,700–£28,100/year, 2027-28 (international fee, paid by EU students; depends on course; rises 4% a year after the first) / £10,050/year (UK students only)");
  const ie = tuitionOf("€26,500–€29,000/year, 2026-27 (rises about 3% each year)");
  const eth = tuitionOf("CHF 730/semester, 2026-27 (Swiss residents); CHF 2,190/semester if you move to Switzerland to study (from autumn 2025)");
  const unknown = tuitionOf("Depends on the programme");

  assert.equal(unknown, null);
  assert.equal(compareCosts([copenhagen, maastricht]).best, 0);
  assert.equal(compareCosts([copenhagen, bocconi]).best, 0);
  assert.equal(compareCosts([surrey, ie]).best, 1);
  assert.equal(compareCosts([eth, maastricht]).best, 0);
  assert.equal(compareCosts([unknown, maastricht]).best, null);
  assert.equal(compareCosts([unknown, copenhagen]).best, null);
});

test("the shared rates: one definition, with its date", () => {
  assert.equal(EUR_PER.EUR, 1);
  for (const currency of ["GBP", "CHF"] as const) {
    assert.ok(Number.isFinite(EUR_PER[currency]) && EUR_PER[currency] > 0, `${currency}: ${EUR_PER[currency]}`);
  }
  // The date is printed on the page as it is written here.
  assert.match(EUR_PER_DATE, /^\d{1,2} [A-Z][a-z]{2} \d{4}$/);
  // Euro stays as it is; everything else comes back as euro.
  assert.deepEqual(inEuro(eur(900, 1200)), eur(900, 1200));
  assert.deepEqual(inEuro(gbp(100, 200)), eur(100 * EUR_PER.GBP, 200 * EUR_PER.GBP));
  assert.deepEqual(inEuro(chf(100)), eur(100 * EUR_PER.CHF));
});
