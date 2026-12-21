import type { TrialState } from "../types/school.types";

const DAY_MS = 24 * 60 * 60 * 1000;

interface ITrialStatus {
  state: TrialState;
  // Whole days left, rounded up: a trial ending later today has 1 left.
  daysLeft: number;
}

export function trialStatus(
  trialEndsAt: string,
  now = Date.now(),
): ITrialStatus {
  const msLeft = Date.parse(trialEndsAt) - now;

  // Also catches an unreadable date (NaN), which is safer shown as ended.
  if (!(msLeft > 0)) {
    return { state: "ended", daysLeft: 0 };
  }

  return { state: "active", daysLeft: Math.ceil(msLeft / DAY_MS) };
}
