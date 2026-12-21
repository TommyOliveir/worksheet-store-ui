import type { UseFormRegisterReturn } from "react-hook-form";
import { PlanCard } from "./PlanCard";
import type { ISchoolPlan } from "../types/school.types";

interface IPlanPickerProps {
  plans: ISchoolPlan[];
  // The form's `register("plan")`: one radio per plan.
  inputProps: UseFormRegisterReturn<"plan">;
}

// The radios are visually hidden; the whole card is the label, and it shows
// the checked and keyboard-focus states of its radio.
export const PlanPicker = ({ plans, inputProps }: IPlanPickerProps) => (
  <fieldset>
    <legend className="text-sm font-medium">Plan</legend>
    <div className="mt-4 grid gap-4 sm:grid-cols-3">
      {plans.map((plan) => (
        <label key={plan.plan} className="group block cursor-pointer">
          <input
            type="radio"
            value={plan.plan}
            className="sr-only"
            {...inputProps}
          />
          <PlanCard
            plan={plan}
            className="group-has-checked:border-primary group-has-checked:ring-2 group-has-checked:ring-primary/40 group-has-focus-visible:ring-3 group-has-focus-visible:ring-ring/50"
          />
        </label>
      ))}
    </div>
  </fieldset>
);
