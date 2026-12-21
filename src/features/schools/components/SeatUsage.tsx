import type { ISeatUsage } from "../types/school.types";

interface ISeatUsageProps {
  label: string;
  usage: ISeatUsage;
}

export const SeatUsage = ({ label, usage }: ISeatUsageProps) => {
  const { used, limit } = usage;
  const percent = limit > 0 ? Math.min(100, (used / limit) * 100) : 100;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">
          {used} / {limit}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={used}
        className="h-2 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
