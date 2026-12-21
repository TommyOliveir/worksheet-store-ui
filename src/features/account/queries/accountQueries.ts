export const accountKeys = {
  // Every user's session list: what to invalidate after revoking.
  sessions: () => ["account", "sessions"] as const,
  // Keyed by user id, like orderKeys.mineFor, so a cached list never shows
  // up for the next person to sign in on this browser.
  sessionsFor: (userId: string | undefined) =>
    [...accountKeys.sessions(), userId] as const,
};
