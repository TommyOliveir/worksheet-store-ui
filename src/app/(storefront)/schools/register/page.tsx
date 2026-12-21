import { fetchSchoolPlans } from "@/features/schools/api/schools";
import { SchoolRegisterForm } from "@/features/schools/components/SchoolRegisterForm";
import { parsePlanParam } from "@/features/schools/lib/planParam";

const SchoolRegisterPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const [plans, query] = await Promise.all([fetchSchoolPlans(), searchParams]);

  return (
    <SchoolRegisterForm
      plans={plans}
      initialPlan={parsePlanParam(query.plan)}
    />
  );
};

export default SchoolRegisterPage;
