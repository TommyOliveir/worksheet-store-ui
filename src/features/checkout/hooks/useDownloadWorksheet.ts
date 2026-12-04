"use client";

import { useMutation } from "@tanstack/react-query";
import { fetchDownloadUrl } from "@/features/checkout/api/checkout";

export function useDownloadWorksheet() {
  return useMutation({ mutationFn: fetchDownloadUrl });
}
