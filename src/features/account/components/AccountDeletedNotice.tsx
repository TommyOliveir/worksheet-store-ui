import Link from "next/link";
import { XIcon } from "lucide-react";

// Presentational: shown on the homepage after a deletion. Dismissing links to
// the bare homepage, which drops the query parameter, so no state is needed.
export const AccountDeletedNotice = () => (
  <div
    role="status"
    className="mx-4 mt-4 flex items-start justify-between gap-3 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800"
  >
    <p>
      Your account has been deleted and you have been signed out everywhere.
    </p>
    <Link
      href="/"
      replace
      scroll={false}
      aria-label="Dismiss"
      className="shrink-0 rounded-md p-0.5 hover:bg-green-100 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <XIcon className="size-4" />
    </Link>
  </div>
);
