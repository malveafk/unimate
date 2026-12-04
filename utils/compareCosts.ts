// Who gets the "LOWEST" / "CHEAPER" badge on the Compare Page, and how long
// each cost bar is.
//
// Audit, December 2026. The page decided this inline, with
//   const values = costs.map((c) => c?.tuition?.max ?? 0);
//   const lowest = Math.min(...values.filter(Boolean));
// and gave the badge to the wrong university in three ways:
//   - filter(Boolean) removes 0, and 0 is FREE: Copenhagen (free) against
//     Maastricht (€2,771) gave the badge to Maastricht;
//   - "?? 0" turns a missing figure into 0, so "we do not know" and "free"
//     were the same value;
//   - £28,100 and €29,000 were compared as 28100 and 29000, so the pound
//     figure won although it is the larger amount. The bars were drawn on
//     that same mixed scale.
//
// The rules, in one place and without React so that they can be tested
// (tests/compareCosts.test.ts):
//   1. Every figure is put in euro first (inEuro, fixed ECB reference rates).
//      Only to compare: the page keeps showing the original amounts.
//   2. A missing figure (null) is not a number. It never wins, it is never
//      zero, and it does not stop the other columns from being compared.
//   3. The badge goes to the university that is lower at BOTH ends of its
//      range, against every other university that has a figure. Free is
//      { min: 0, max: 0 }, so it beats everything that is not free too.
//   4. No badge when there is nothing to compare (fewer than two figures),
//      when the lowest figure is shared (a tie), or when two ranges cross:
//      €2,771 against €156–€2,924 has no honest winner, because which one is
//      cheaper depends on the student.
//   5. Bars use the euro value as well, so a pound bar and a euro bar are on
//      one scale. A bar shows the upper end of the range.

import { inEuro, type Money } from "./universityCosts";

export type CostComparison = {
  /** Index of the column that gets the badge, or null when nobody gets it. */
  best: number | null;
  /**
   * True when the figures compared are in more than one currency, so the badge
   * and the bars depend on the exchange rates. The page must then say so, with
   * the date of the rates (EUR_PER_DATE), next to the result.
   */
  acrossCurrencies: boolean;
  /**
   * Bar length of each column, from 0 to 1, as a share of the largest figure.
   * Null where the figure is missing: the page draws no bar, because an empty
   * bar would read as "free".
   */
  bars: (number | null)[];
};

/** Both amounts in euro. True when `a` is lower at both ends and is not the same range. */
function isLower(a: Money, b: Money): boolean {
  return a.min <= b.min && a.max <= b.max && (a.min < b.min || a.max < b.max);
}

/**
 * @param figures one entry per column, in column order; null where the
 *                university has no figure (or the column is empty).
 */
export function compareCosts(figures: readonly (Money | null)[]): CostComparison {
  const euro = figures.map((m) => (m ? inEuro(m) : null));

  // At most one column can be lower than all the others: if two were, each
  // would have to be lower than the other. With a single figure the test below
  // would pass with nothing to compare against, hence the count.
  const known = euro.filter((m) => m !== null).length;
  const winner =
    known < 2
      ? -1
      : euro.findIndex((a, i) => a !== null && euro.every((b, j) => j === i || b === null || isLower(a, b)));

  // Zero is zero in every currency: "free" against a pound figure does not
  // depend on any rate, and must not be reported as an approximate comparison.
  const currencies = new Set(
    figures.filter((m): m is Money => m !== null && (m.min > 0 || m.max > 0)).map((m) => m.currency)
  );

  const upper = euro.map((m) => (m ? m.max : null));
  const longest = Math.max(0, ...upper.filter((v): v is number => v !== null));

  return {
    best: winner === -1 ? null : winner,
    acrossCurrencies: currencies.size > 1,
    bars: upper.map((v) => (v === null ? null : longest > 0 ? v / longest : 0)),
  };
}
