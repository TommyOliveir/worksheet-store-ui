import { CalendarClock, School, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SeatUsage } from "./SeatUsage";
import { SCHOOL_PLAN_UI, SCHOOL_ROLE_LABEL } from "../constants/schools";
import { trialStatus } from "../lib/trialStatus";
import type { IMySchool, TrialState } from "../types/school.types";

const TRIAL_TEXT: Record<
  TrialState,
  (daysLeft: number, endDate: string) => string
> = {
  active: (daysLeft, endDate) =>
    `Free trial: ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left (ends ${endDate})`,
  ended: (_daysLeft, endDate) => `Free trial ended on ${endDate}`,
};

const TRIAL_STYLE: Record<TrialState, string> = {
  active: "border-primary/30 bg-primary/5 text-foreground",
  ended: "border-amber-300 bg-amber-50 text-amber-900",
};

interface ISchoolOverviewProps {
  school: IMySchool;
}

export const SchoolOverview = ({ school }: ISchoolOverviewProps) => {
  const { state, daysLeft } = trialStatus(school.trialEndsAt);
  const endDate = new Date(school.trialEndsAt).toLocaleDateString();
  const details = [`${SCHOOL_PLAN_UI[school.plan].label} plan`, school.country]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="mx-auto my-12 flex max-w-3xl flex-col gap-6 px-4">
      <div className="flex items-start gap-4">
        <School className="size-10 shrink-0 text-primary" aria-hidden />
        <div className="min-w-0">
          <h1 className="text-2xl font-bold">{school.name}</h1>
          <p className="text-sm text-muted-foreground">
            {details} · {SCHOOL_ROLE_LABEL[school.role]}
          </p>
        </div>
      </div>

      <p
        className={cn(
          "flex items-center gap-2 rounded-lg border px-4 py-3 text-sm",
          TRIAL_STYLE[state],
        )}
      >
        <CalendarClock className="size-4 shrink-0" aria-hidden />
        {TRIAL_TEXT[state](daysLeft, endDate)}
      </p>

      <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="flex items-center gap-2 font-semibold">
          <Users className="size-4 text-primary" aria-hidden />
          Seats
        </h2>
        <div className="mt-4 flex flex-col gap-4">
          <SeatUsage label="Teachers" usage={school.seats.teachers} />
          <SeatUsage label="Students" usage={school.seats.students} />
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="font-semibold">Next steps</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Inviting teachers and creating classes with a join code for students
          are coming soon.
        </p>
        <Button className="mt-4" disabled>
          <UserPlus />
          Invite teachers (coming soon)
        </Button>
      </section>
    </div>
  );
};
