import { z } from "zod";
import { DEFAULT_SCHOOL_PLAN, SELF_SERVE_PLANS } from "../constants/schools";
import type { SelfServePlan } from "../types/school.types";

// `?plan=` comes from a link anyone can edit: anything that isn't a
// self-serve plan falls back to the default instead of failing the page.
const planParamSchema = z.enum(SELF_SERVE_PLANS).catch(DEFAULT_SCHOOL_PLAN);

export function parsePlanParam(
  value: string | string[] | undefined,
): SelfServePlan {
  return planParamSchema.parse(value);
}
