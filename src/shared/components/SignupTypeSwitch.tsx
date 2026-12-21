import Link from "next/link";
import { cn } from "@/lib/utils";

type SignupType = "individual" | "school";

// Each sign-up form lives on its own page, so the switch is plain links: it
// works before the page has hydrated, and either form can be linked to.
const SIGNUP_TYPES: Record<SignupType, { label: string; href: string }> = {
  individual: { label: "Individual", href: "/register" },
  school: { label: "School", href: "/schools/register" },
};

interface ISignupTypeSwitchProps {
  current: SignupType;
  className?: string;
}

export const SignupTypeSwitch = ({
  current,
  className,
}: ISignupTypeSwitchProps) => (
  <nav
    aria-label="Account type"
    className={cn("grid grid-cols-2 gap-1 rounded-lg bg-muted p-1", className)}
  >
    {Object.entries(SIGNUP_TYPES).map(([type, { label, href }]) => {
      const isCurrent = type === current;

      return (
        <Link
          key={type}
          href={href}
          aria-current={isCurrent ? "page" : undefined}
          className={cn(
            "rounded-md px-3 py-1.5 text-center text-sm font-medium text-muted-foreground transition outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
            isCurrent && "bg-background text-foreground shadow-sm",
          )}
        >
          {label}
        </Link>
      );
    })}
  </nav>
);
