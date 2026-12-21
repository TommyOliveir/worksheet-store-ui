import type {
  SchoolPlan,
  SchoolRole,
  SelfServePlan,
} from "../types/school.types";

export const SELF_SERVE_PLANS = [
  "SMALL",
  "STANDARD",
  "LARGE",
] as const satisfies readonly SelfServePlan[];

// Preselected when the link names no plan, or one that doesn't exist.
export const DEFAULT_SCHOOL_PLAN: SelfServePlan = "STANDARD";

export const SCHOOL_PLAN_UI: Record<
  SchoolPlan,
  { label: string; tagline: string; isPopular: boolean }
> = {
  SMALL: {
    label: "Small",
    tagline: "For a small school or a single department.",
    isPopular: false,
  },
  STANDARD: {
    label: "Standard",
    tagline: "For most primary and secondary schools.",
    isPopular: true,
  },
  LARGE: {
    label: "Large",
    tagline: "For large schools with many classes.",
    isPopular: false,
  },
  CUSTOM: {
    label: "Custom",
    tagline:
      "More seats, several sites or a district? We'll set up a plan for you.",
    isPopular: false,
  },
};

export const SCHOOL_ROLE_LABEL: Record<SchoolRole, string> = {
  ADMIN: "School admin",
  TEACHER: "Teacher",
  STUDENT: "Student",
};

// Same name and limit as SCHOOL_NAME_MAX_LENGTH in the API's
// src/modules/schools/schools.constants.ts.
export const SCHOOL_NAME_MAX_LENGTH = 120;
// Same as SCHOOL_COUNTRY_MAX_LENGTH in the API's
// src/modules/schools/schools.constants.ts.
export const SCHOOL_COUNTRY_MAX_LENGTH = 80;

// Read as a literal `process.env.NEXT_PUBLIC_…` so Next inlines it at build
// time. Unset means the Custom plan shows no contact link.
export const SCHOOLS_CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_SCHOOLS_CONTACT_EMAIL ?? "";
