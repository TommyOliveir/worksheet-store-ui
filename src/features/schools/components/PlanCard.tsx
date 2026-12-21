import type { ReactNode } from "react";
import { GraduationCap, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { SCHOOL_PLAN_UI } from "../constants/schools";
import type { ISchoolPlan } from "../types/school.types";

interface IPlanCardProps {
  plan: ISchoolPlan;
  className?: string;
  // The card's action (a link or button), pinned to the bottom.
  children?: ReactNode;
}

export const PlanCard = ({ plan, className, children }: IPlanCardProps) => {
  const { label, tagline, isPopular } = SCHOOL_PLAN_UI[plan.plan];

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition",
        isPopular && "border-primary/60",
        className,
      )}
    >
      {isPopular && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
          Most popular
        </span>
      )}
      <h3 className="text-lg font-semibold">{label}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>
      <ul className="mt-4 flex flex-col gap-2 text-sm">
        <li className="flex items-center gap-2">
          <Users className="size-4 text-primary" aria-hidden />
          Up to {plan.teacherSeats} teachers
        </li>
        <li className="flex items-center gap-2">
          <GraduationCap className="size-4 text-primary" aria-hidden />
          Up to {plan.studentSeats} students
        </li>
      </ul>
      <p className="mt-4 text-sm font-medium">
        {plan.trialDays}-day free trial, no card needed
      </p>
      {children && <div className="mt-auto pt-6">{children}</div>}
    </div>
  );
};
