import { School } from "lucide-react";
import { StatusCard } from "@/shared/components/StatusCard";
import { ContinueShoppingButton } from "@/shared/components/ContinueShoppingButton";

// Placeholder until school registration and the learning platform exist:
// it reserves the "For schools" entry point in the navbar and the hero.
const SchoolsPage = () => {
  return (
    <StatusCard
      icon={<School className="size-12 text-primary" />}
      title="Our learning platform for schools is coming soon"
      description="Register your school once and give every teacher and class access to the worksheet library and online learning tools."
    >
      <ContinueShoppingButton />
    </StatusCard>
  );
};

export default SchoolsPage;
