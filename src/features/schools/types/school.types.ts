import type {
  IGoogleLoginPayload,
  IRegisterPayload,
} from "@/features/auth/types/auth.types";

export type SchoolPlan = "SMALL" | "STANDARD" | "LARGE" | "CUSTOM";

// CUSTOM is agreed by contact; the others can be picked when registering.
export type SelfServePlan = Exclude<SchoolPlan, "CUSTOM">;

export type SchoolRole = "ADMIN" | "TEACHER" | "STUDENT";

// A plan as GET /schools/plans offers it.
export interface ISchoolPlan {
  plan: SelfServePlan;
  teacherSeats: number;
  studentSeats: number;
  trialDays: number;
}

export interface ICreateSchoolPayload {
  name: string;
  country?: string;
  plan: SelfServePlan;
}

// A new account and its school, created together.
export interface IRegisterSchoolPayload extends IRegisterPayload {
  school: ICreateSchoolPayload;
}

// A Google sign-in and its school, created together.
export interface IGoogleSchoolPayload extends IGoogleLoginPayload {
  school: ICreateSchoolPayload;
}

export interface ISeatUsage {
  used: number;
  limit: number;
}

export interface IMySchool {
  id: string;
  name: string;
  country: string | null;
  plan: SchoolPlan;
  role: SchoolRole;
  // ISO date.
  trialEndsAt: string;
  seats: { teachers: ISeatUsage; students: ISeatUsage };
}

// Where the free trial stands, for the dashboard.
export type TrialState = "active" | "ended";
