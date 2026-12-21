import { ApiError, get, post } from "@/shared/api/client";
import type { IAuthResponse } from "@/features/auth/types/auth.types";
import type {
  ICreateSchoolPayload,
  IGoogleSchoolPayload,
  IMySchool,
  IRegisterSchoolPayload,
  ISchoolPlan,
} from "../types/school.types";

export function fetchSchoolPlans(): Promise<ISchoolPlan[]> {
  return get<ISchoolPlan[]>("/schools/plans", {
    requiresAuth: false,
    cache: "no-store",
  });
}

// The API answers 404 when the user belongs to no school, which is an
// ordinary answer here rather than a failure: it comes back as null.
export async function fetchMySchool(): Promise<IMySchool | null> {
  try {
    return await get<IMySchool>("/schools/mine");
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

// A signed-in user registering a school they will run.
export function createSchool(
  payload: ICreateSchoolPayload,
): Promise<IMySchool> {
  return post<IMySchool, ICreateSchoolPayload>("/schools", payload);
}

// A new account and its school in one request; signs the user in like
// register does. requiresAuth: false, as there is no session yet.
export function registerSchool(
  payload: IRegisterSchoolPayload,
): Promise<IAuthResponse> {
  return post<IAuthResponse, IRegisterSchoolPayload>(
    "/auth/register-school",
    payload,
    { requiresAuth: false },
  );
}

// The same with a Google account (created or linked as in /auth/google)
// instead of a password.
export function registerSchoolWithGoogle(
  payload: IGoogleSchoolPayload,
): Promise<IAuthResponse> {
  return post<IAuthResponse, IGoogleSchoolPayload>(
    "/auth/google-school",
    payload,
    { requiresAuth: false },
  );
}
