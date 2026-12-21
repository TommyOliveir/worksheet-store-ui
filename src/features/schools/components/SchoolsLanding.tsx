import Link from "next/link";
import { School } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlanCard } from "./PlanCard";
import { CustomPlanCard } from "./CustomPlanCard";
import { SCHOOLS_CONTACT_EMAIL } from "../constants/schools";
import type { ISchoolPlan } from "../types/school.types";

const STEPS = [
  {
    title: "Register your school",
    description:
      "Pick a plan and start a free trial. You become the school admin.",
  },
  {
    title: "Invite your teachers",
    description: "Teachers join by email and use the whole worksheet library.",
  },
  {
    title: "Open your classes",
    description:
      "Students join a class with its code, no email address needed.",
  },
];

interface ISchoolsLandingProps {
  plans: ISchoolPlan[];
}

export const SchoolsLanding = ({ plans }: ISchoolsLandingProps) => (
  <div className="mx-auto my-12 flex max-w-5xl flex-col gap-12 px-4">
    <section className="text-center">
      <School className="mx-auto size-12 text-primary" aria-hidden />
      <h1 className="mt-4 text-3xl font-bold">
        Worksheets and learning tools for your whole school
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
        Register your school once and give every teacher and class access to the
        worksheet library and online learning tools.
      </p>
    </section>

    <section aria-labelledby="plans-heading">
      <h2 id="plans-heading" className="sr-only">
        Plans
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <PlanCard key={plan.plan} plan={plan}>
            <Button
              className="w-full"
              nativeButton={false}
              render={<Link href={`/schools/register?plan=${plan.plan}`} />}
            >
              Start free trial
            </Button>
          </PlanCard>
        ))}
        <CustomPlanCard contactEmail={SCHOOLS_CONTACT_EMAIL} />
      </div>
    </section>

    <section aria-labelledby="steps-heading">
      <h2 id="steps-heading" className="text-xl font-semibold">
        How it works
      </h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="rounded-xl border border-border bg-card p-5"
          >
            <span className="text-sm font-semibold text-primary">
              Step {index + 1}
            </span>
            <h3 className="mt-1 font-medium">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted-foreground">
        Teacher invites and classes are coming soon.{" "}
        <Link
          href="/schools/dashboard"
          className="text-primary hover:underline"
        >
          Already registered? Go to your school
        </Link>
      </p>
    </section>
  </div>
);
