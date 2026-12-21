import type { IMySchool, ISchoolPlan } from "../types/school.types";

export function createSchoolPlans(): ISchoolPlan[] {
  return [
    { plan: "SMALL", teacherSeats: 3, studentSeats: 50, trialDays: 30 },
    { plan: "STANDARD", teacherSeats: 8, studentSeats: 100, trialDays: 30 },
    { plan: "LARGE", teacherSeats: 20, studentSeats: 300, trialDays: 30 },
  ];
}

// A school the signed-in user runs, on the Standard plan, mid-trial.
export function createMySchool(overrides: Partial<IMySchool> = {}): IMySchool {
  return {
    id: "school-1",
    name: "Hillside Primary",
    country: "Ireland",
    plan: "STANDARD",
    role: "ADMIN",
    trialEndsAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    seats: {
      teachers: { used: 2, limit: 8 },
      students: { used: 37, limit: 100 },
    },
    ...overrides,
  };
}
