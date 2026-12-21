import type { IAuthUser } from "@/shared/types/user";

// The tokens themselves are set as httpOnly cookies and never reach this code.
export interface IAuthResponse {
  user: IAuthUser;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

// `credential` is the ID token (a JWT) Google Identity Services returns. The
// API verifies it; the browser never decodes or trusts it.
export interface IGoogleLoginPayload {
  credential: string;
}

// Which page the Google button sits on; picks the button's wording.
export type GoogleSignInMode = "signin" | "signup";

// The token from an emailed link (verification or password reset).
export interface IEmailTokenPayload {
  token: string;
}

export interface IForgotPasswordPayload {
  email: string;
}

export interface IResetPasswordPayload {
  token: string;
  password: string;
}

export interface IRegisterPayload {
  email: string;
  password: string;
  fullName: string;
}
