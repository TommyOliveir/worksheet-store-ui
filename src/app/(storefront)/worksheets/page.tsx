import { CatalogHeader } from "@/features/worksheets/components/CatalogHeader";
import { WorksheetGrid } from "@/features/worksheets/components/WorksheetGrid";
import { fetchWorksheets } from "@/features/worksheets/api/worksheets";

const WorksheetsPage = async () => {
  const worksheets = await fetchWorksheets();

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-12 md:px-16">
      <CatalogHeader count={worksheets.length} />
      <WorksheetGrid worksheets={worksheets} />
    </div>
  );
};

export default WorksheetsPage;
