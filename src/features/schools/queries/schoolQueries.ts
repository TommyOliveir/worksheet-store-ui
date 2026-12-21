export const schoolKeys = {
  // Every user's school: what to invalidate.
  mine: () => ["schools", "mine"] as const,
  // Keyed by user id, like orderKeys.mineFor, so a cached school never shows
  // up for the next person to sign in on this browser.
  mineFor: (userId: string | undefined) =>
    [...schoolKeys.mine(), userId] as const,
};
