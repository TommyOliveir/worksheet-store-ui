import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, get } from "@/shared/api/client";
import { fetchMySchool } from "./schools";
import { createMySchool } from "../test-fixtures/schoolFixtures";

vi.mock("@/shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/shared/api/client")>()),
  get: vi.fn(),
}));

describe("fetchMySchool", () => {
  beforeEach(() => {
    vi.mocked(get).mockReset();
  });

  it("should return the user's school", async () => {
    const school = createMySchool();
    vi.mocked(get).mockResolvedValue(school);

    await expect(fetchMySchool()).resolves.toBe(school);
  });

  it("should answer null when the user belongs to no school", async () => {
    vi.mocked(get).mockRejectedValue(new ApiError(404, "Not a member"));

    await expect(fetchMySchool()).resolves.toBe(null);
  });

  it("should rethrow any other failure", async () => {
    const error = new ApiError(500, "Internal server error");
    vi.mocked(get).mockRejectedValue(error);

    await expect(fetchMySchool()).rejects.toBe(error);
  });
});
