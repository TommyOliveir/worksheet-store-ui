// Shared: the auth feature and the navbar's account menu both read this.
// Not exported: the API assigns the role, so nothing outside this file names
// the type any more.
type UserRole = "TEACHER" | "BUYER" | "ADMIN";

export interface IAuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  // ISO date, or null until the user confirms the email. Checkout needs it.
  emailVerifiedAt: string | null;
}
