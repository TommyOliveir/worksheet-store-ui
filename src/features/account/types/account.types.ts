// One signed-in browser or device, as GET /auth/sessions returns it.
export interface ISession {
  id: string;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: string;
  lastActiveAt: string;
  // The session this browser is using.
  current: boolean;
}
