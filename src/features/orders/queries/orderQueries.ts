export const orderKeys = {
  // Every user's purchases: what to invalidate after something is bought.
  mine: () => ["orders", "mine"] as const,
  // Keyed by user id: a shared key would let the next person to log in on
  // this browser read the previous one's orders out of the cache.
  mineFor: (userId: string | undefined) =>
    [...orderKeys.mine(), userId] as const,
};
