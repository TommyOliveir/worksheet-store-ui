export const checkoutKeys = {
  session: (sessionId: string) => ["checkout", "session", sessionId] as const,
};
