"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { createSchool } from "../api/schools";
import { schoolKeys } from "../queries/schoolQueries";

// A signed-in user registering a school. The response is the new school, so
// it goes straight into the cache the dashboard and navbar read.
export function useCreateSchool() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createSchool,
    onSuccess: (school) => {
      queryClient.setQueryData(schoolKeys.mineFor(user?.id), school);
    },
  });

  return {
    createSchool: mutation.mutate,
    isCreatingSchool: mutation.isPending,
    hasCreatedSchool: mutation.isSuccess,
    createSchoolError: mutation.error,
  };
}
