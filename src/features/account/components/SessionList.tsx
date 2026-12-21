import { Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { describeUserAgent } from "@/features/account/lib/userAgent";
import type { ISession } from "@/features/account/types/account.types";

interface ISessionListProps {
  sessions: ISession[];
  revokingSessionId: string | undefined;
  disabled: boolean;
  onRevoke: (sessionId: string) => void;
}

// Presentational: one row per signed-in device. The current one has no sign
// out button here; the account menu's "Log out" covers it.
export const SessionList = ({
  sessions,
  revokingSessionId,
  disabled,
  onRevoke,
}: ISessionListProps) => (
  <ul className="flex flex-col divide-y divide-border">
    {sessions.map((session) => (
      <li
        key={session.id}
        className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
      >
        <div className="flex min-w-0 items-start gap-3">
          <Monitor className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 font-medium">
              {describeUserAgent(session.userAgent)}
              {session.current && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  This device
                </span>
              )}
            </p>
            <p className="truncate text-sm text-muted-foreground">
              {session.ipAddress ? `${session.ipAddress} · ` : ""}
              Last active {new Date(session.lastActiveAt).toLocaleString()}
            </p>
          </div>
        </div>
        {!session.current && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onRevoke(session.id)}
            disabled={disabled}
          >
            {revokingSessionId === session.id ? "Signing out..." : "Sign out"}
          </Button>
        )}
      </li>
    ))}
  </ul>
);
