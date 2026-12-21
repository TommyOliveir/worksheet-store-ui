"use client";

import Link from "next/link";
import { Loader2, LogIn, School, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/AuthContext";
import { StatusCard } from "@/shared/components/StatusCard";
import { SchoolOverview } from "./SchoolOverview";
import { useMySchool } from "../hooks/useMySchool";

export const SchoolDashboardContent = () => {
  const { user, isAuthenticated, isHydrated } = useAuth();
  const { data, isPending, isError, refetch, isRefetching } = useMySchool(
    user?.id,
  );

  if (!isHydrated) {
    return null;
  }

  if (!isAuthenticated) {
    return (
      <StatusCard
        icon={<LogIn className="size-12 text-primary" />}
        title="Log in to see your school"
        description="Your school's plan and seats are shown to its members."
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={
            <Link
              href={`/login?redirect=${encodeURIComponent("/schools/dashboard")}`}
            >
              Log in
            </Link>
          }
        />
      </StatusCard>
    );
  }

  if (isPending) {
    return (
      <StatusCard
        icon={<Loader2 className="size-12 text-primary animate-spin" />}
        title="Loading your school..."
        description="Just a moment."
      />
    );
  }

  if (isError) {
    return (
      <StatusCard
        icon={<XCircle className="size-12 text-destructive" />}
        title="Couldn't load your school"
        description="Something went wrong. Please try again."
      >
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => refetch()}
          disabled={isRefetching}
        >
          {isRefetching ? "Retrying..." : "Try again"}
        </Button>
      </StatusCard>
    );
  }

  if (!data) {
    return (
      <StatusCard
        icon={<School className="size-12 text-muted-foreground" />}
        title="You're not part of a school yet"
        description="Register your school to start a free trial for your teachers and students."
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={<Link href="/schools/register">Register your school</Link>}
        />
      </StatusCard>
    );
  }

  return <SchoolOverview school={data} />;
};
