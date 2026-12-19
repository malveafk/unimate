/**
 * Where a university's tuition and living-cost figures come from, and the day
 * they were checked: the one reader of app/data/costSources.ts.
 *
 * The university page (app/universities/[id]/page.tsx) and the chatbot
 * (utils/knowledge/context.ts) both call these functions, so they show the
 * same source and the same date for a figure. universityMeta.checkedOn is a
 * different date: it dates the admissions lines (deadline, requirements),
 * never the costs.
 */
import { costSources, type CostSource } from "../app/data/costSources";

export type CostField = "tuition" | "livingCost";

/** The documented sources of one figure, or undefined when none is documented yet. */
export function costSourcesFor(universityId: string, field: CostField): CostSource[] | undefined {
  const list = costSources[universityId]?.[field];
  return list?.length ? list : undefined;
}

/** The day the figure was checked on its source ("D Month YYYY"), or null. */
export function costCheckedOn(sources: CostSource[] | undefined): string | null {
  return sources?.[0]?.checkedOn ?? null;
}
