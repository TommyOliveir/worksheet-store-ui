"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchMySchool } from "../api/schools";
import { schoolKeys } from "../queries/schoolQueries";

// null when the signed-in user belongs to no school.
export function useMySchool(userId: string | undefined) {
  return useQuery({
    queryKey: schoolKeys.mineFor(userId),
    queryFn: fetchMySchool,
    enabled: Boolean(userId),
  });
}
