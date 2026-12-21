import { describe, expect, it } from "vitest";
import { parsePlanParam } from "./planParam";

describe("parsePlanParam", () => {
  it.each(["SMALL", "STANDARD", "LARGE"] as const)(
    "should keep the %s plan",
    (plan) => {
      expect(parsePlanParam(plan)).toBe(plan);
    },
  );

  it.each([
    ["no plan", undefined],
    ["an unknown plan", "garbage"],
    ["the custom plan", "CUSTOM"],
    ["a repeated parameter", ["SMALL", "LARGE"]],
  ])("should fall back to Standard for %s", (_label, value) => {
    expect(parsePlanParam(value)).toBe("STANDARD");
  });
});
