import { describe, expect, it } from "vitest";
import { trialStatus } from "./trialStatus";

const NOW = Date.parse("2027-01-01T12:00:00.000Z");

describe("trialStatus", () => {
  it("should count whole days left, rounding up", () => {
    expect(trialStatus("2027-01-31T12:00:00.000Z", NOW)).toEqual({
      state: "active",
      daysLeft: 30,
    });
    expect(trialStatus("2027-01-01T13:00:00.000Z", NOW)).toEqual({
      state: "active",
      daysLeft: 1,
    });
  });

  it.each([
    ["a past date", "2026-12-31T12:00:00.000Z"],
    ["the current moment", "2027-01-01T12:00:00.000Z"],
    ["an unreadable date", "not a date"],
  ])("should report the trial as ended for %s", (_label, value) => {
    expect(trialStatus(value, NOW)).toEqual({ state: "ended", daysLeft: 0 });
  });
});
