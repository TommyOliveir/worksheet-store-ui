import { get, post } from "@/shared/api/client";
import type { IAuthUser } from "@/shared/types/user";
import type {
  IAuthResponse,
  IGoogleLoginPayload,
  ILoginPayload,
  IRegisterPayload,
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

// A 401 here just means nobody is signed in, which is not a lost session to
// redirect over.
export function fetchMe(): Promise<IAuthUser> {
  return get<IAuthUser>("/users/me", { skipAuthRedirect: true });
}
