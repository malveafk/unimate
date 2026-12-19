import { universityMeta } from "../app/data/universityMeta";

// One rule for every page that shows an application deadline for a programme:
// the programme's own deadline (universities.ts) first, then the university's
// main deadline (universityMeta.ts). Pages without a programme in view (the
// universities list, the home countdown, compare) keep the university deadline.

type ProgrammeAdmission = {
  applicationDeadline?: string;
  limitedPlaces?: boolean;
};

export type ResolvedDeadline = {
  date: string;              // as written: "15 January 2027", or "Expected June 2027"
  fromProgramme: boolean;    // true = the programme's own date, false = the university's main deadline
  limitedPlaces?: boolean;   // only when the programme states it
};

export function programmeDeadline(universityId: string, programme?: ProgrammeAdmission | null): ResolvedDeadline | null {
  if (programme?.applicationDeadline) {
    return { date: programme.applicationDeadline, fromProgramme: true, limitedPlaces: programme.limitedPlaces };
  }
  const meta = universityMeta[universityId];
  if (!meta) return null;
  return { date: meta.applicationDeadline, fromProgramme: false, limitedPlaces: programme?.limitedPlaces };
}
