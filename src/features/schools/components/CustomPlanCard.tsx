import { Building2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCHOOL_PLAN_UI } from "../constants/schools";

interface ICustomPlanCardProps {
  // Empty when no contact address is configured: the card then has no link.
  contactEmail: string;
}

export const CustomPlanCard = ({ contactEmail }: ICustomPlanCardProps) => {
  const { label, tagline } = SCHOOL_PLAN_UI.CUSTOM;

  return (
    <div className="flex h-full flex-col rounded-xl border border-dashed border-border bg-muted/40 p-6">
      <h3 className="text-lg font-semibold">{label}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>
      <p className="mt-4 flex items-center gap-2 text-sm">
        <Building2 className="size-4 text-primary" aria-hidden />
        Any number of teachers and students
      </p>
      {contactEmail && (
        <div className="mt-auto pt-6">
          <Button
            variant="outline"
            className="w-full"
            nativeButton={false}
            render={<a href={`mailto:${contactEmail}`} />}
          >
            <Mail />
            Contact us
          </Button>
        </div>
      )}
    </div>
  );
};
