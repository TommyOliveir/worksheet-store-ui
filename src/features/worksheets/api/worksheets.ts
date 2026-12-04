import { get, postForm } from "@/shared/api/client";
import type { IWorksheet } from "@/shared/types/worksheet";

export function fetchWorksheets(): Promise<IWorksheet[]> {
  return get<IWorksheet[]>("/worksheets", {
    requiresAuth: false,
    cache: "no-store",
  });
}

export function fetchWorksheetBySlug(slug: string): Promise<IWorksheet> {
  return get<IWorksheet>(`/worksheets/slug/${slug}`, {
    requiresAuth: false,
    cache: "no-store",
  });
}

export function createWorksheet(formData: FormData): Promise<IWorksheet> {
  return postForm<IWorksheet>("/worksheets", formData);
}
