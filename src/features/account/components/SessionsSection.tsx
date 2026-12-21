"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSessions } from "@/features/account/hooks/useSessions";
import { useRevokeSession } from "@/features/account/hooks/useRevokeSession";
import { useRevokeOtherSessions } from "@/features/account/hooks/useRevokeOtherSessions";
import { useLogoutAll } from "@/features/account/hooks/useLogoutAll";
import { SessionList } from "@/features/account/components/SessionList";

interface ISessionsSectionProps {
  userId: string;
}

// Container: the signed-in devices and the actions that end them.
export const SessionsSection = ({ userId }: ISessionsSectionProps) => {
  const { data, isPending, isError, refetch, isRefetching } =
    useSessions(userId);
  const { revokeSession, revokingSessionId, revokeError } = useRevokeSession();
  const { revokeOtherSessions, isRevokingOthers, revokeOthersError } =
    useRevokeOtherSessions();
  const { logoutAll, isLoggingOutAll, logoutAllError } = useLogoutAll();

  const isBusy =
    revokingSessionId !== undefined || isRevokingOthers || isLoggingOutAll;
  const hasOtherSessions = data?.some((session) => !session.current) ?? false;

  // Each stays until that action is tried again.
  const actionErrors = [
    {
      error: revokeError,
      message: "Couldn't sign out that device. Please try again.",
    },
    {
      error: revokeOthersError,
      message: "Couldn't sign out your other devices. Please try again.",
    },
    {
      error: logoutAllError,
      message: "Couldn't sign out everywhere. Please try again.",
    },
  ].filter(({ error }) => error);

  const renderSessions = () => {
    if (isPending) {
      return (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Loading your sessions...
        </p>
      );
    }

    if (isError) {
      return (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-destructive">
            Couldn&apos;t load your sessions.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isRefetching}
          >
            {isRefetching ? "Retrying..." : "Try again"}
          </Button>
        </div>
      );
    }

    if (data.length === 0) {
      return (
        <p className="text-sm text-muted-foreground">
          No active sessions found.
        </p>
      );
    }

    return (
      <SessionList
        sessions={data}
        revokingSessionId={revokingSessionId}
        disabled={isBusy}
        onRevoke={(sessionId) => revokeSession(sessionId)}
      />
    );
  };

  return (
    <section className="bg-card text-card-foreground p-6 border border-border rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold">Where you&apos;re signed in</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Sign out of any device you don&apos;t recognise. It is signed out the
        next time it makes a request.
      </p>

      <div className="mt-5">{renderSessions()}</div>

      {actionErrors.map(({ message }) => (
        <p key={message} className="mt-4 text-sm text-destructive">
          {message}
        </p>
      ))}

      <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
        <Button
          variant="outline"
          onClick={() => revokeOtherSessions()}
          disabled={isBusy || !hasOtherSessions}
        >
          {isRevokingOthers ? "Signing out..." : "Sign out other devices"}
        </Button>
        <Button
          variant="destructive"
          onClick={() => logoutAll()}
          disabled={isBusy}
        >
          {isLoggingOutAll ? "Signing out..." : "Sign out everywhere"}
        </Button>
      </div>
    </section>
  );
};
