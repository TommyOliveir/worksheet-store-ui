import { get, post } from "@/shared/api/client";
import type { IAuthUser } from "@/shared/types/user";
import type {
  IAuthResponse,
  IEmailTokenPayload,
  IForgotPasswordPayload,
  IGoogleLoginPayload,
  ILoginPayload,
  IRegisterPayload,
  IResetPasswordPayload,
} from "@/features/auth/types/auth.types";

// requiresAuth: false on the calls made without a session: their 401 means
// bad credentials (or a rejected Google credential), not a session to refresh.
export function login(payload: ILoginPayload): Promise<IAuthResponse> {
  return post<IAuthResponse, ILoginPayload>("/auth/login", payload, {
    requiresAuth: false,
  });
}

export function loginWithGoogle(
  payload: IGoogleLoginPayload,
): Promise<IAuthResponse> {
  return post<IAuthResponse, IGoogleLoginPayload>("/auth/google", payload, {
    requiresAuth: false,
  });
}

// Role isn't sent: the API assigns BUYER itself. It used to be a field on the
// request, which meant the "buyer only" rule lived in the browser and a plain
// curl could ask for ADMIN.
export function register(payload: IRegisterPayload): Promise<IAuthResponse> {
  return post<IAuthResponse, IRegisterPayload>("/auth/register", payload, {
    requiresAuth: false,
  });
}

// The server clears the httpOnly cookies on its response; the browser can't
// remove them itself.
export function logout(): Promise<void> {
  return post<void, undefined>("/auth/logout", undefined, {
    skipAuthRedirect: true,
  });
}

// Opened from the emailed link, in whatever browser that is: no session
// needed.
export function verifyEmail(payload: IEmailTokenPayload): Promise<void> {
  return post<void, IEmailTokenPayload>("/auth/verify-email", payload, {
    requiresAuth: false,
  });
}

export function resendVerification(): Promise<void> {
  return post<void, undefined>("/auth/resend-verification", undefined);
}

// Succeeds whether or not the email has an account; the API doesn't say.
export function requestPasswordReset(
  payload: IForgotPasswordPayload,
): Promise<void> {
  return post<void, IForgotPasswordPayload>("/auth/forgot-password", payload, {
    requiresAuth: false,
  });
}

// Ends every session of the account, this browser's included.
export function resetPassword(payload: IResetPasswordPayload): Promise<void> {
  return post<void, IResetPasswordPayload>("/auth/reset-password", payload, {
    requiresAuth: false,
  });
}

// A 401 here just means nobody is signed in, which is not a lost session to
// redirect over.
export function fetchMe(): Promise<IAuthUser> {
  return get<IAuthUser>("/users/me", { skipAuthRedirect: true });
}
