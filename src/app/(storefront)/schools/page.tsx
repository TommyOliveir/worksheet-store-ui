import { fetchSchoolPlans } from "@/features/schools/api/schools";
import { SchoolsLanding } from "@/features/schools/components/SchoolsLanding";

const SchoolsPage = async () => {
  const plans = await fetchSchoolPlans();

  return <SchoolsLanding plans={plans} />;
};

export default SchoolsPage;
