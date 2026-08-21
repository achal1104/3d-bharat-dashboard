import { formatINR, formatPercent, formatDate } from "@/utils/format";

describe("formatINR", () => {
  test("formats crores correctly", () => {
    expect(formatINR(10000000)).toBe("₹1.00 Cr");
    expect(formatINR(25000000)).toBe("₹2.50 Cr");
  });

  test("formats lakhs correctly", () => {
    expect(formatINR(500000)).toBe("₹5.00 L");
    expect(formatINR(1500000)).toBe("₹15.00 L");
  });

  test("formats small values with locale", () => {
    expect(formatINR(50000)).toContain("50,000");
  });

  test("handles null/undefined gracefully", () => {
    expect(formatINR(null)).toBe("-");
    expect(formatINR(undefined)).toBe("-");
  });

  test("handles NaN gracefully", () => {
    expect(formatINR(NaN)).toBe("-");
  });
});

describe("formatPercent", () => {
  test("formats with 1 decimal by default", () => {
    expect(formatPercent(12.5)).toBe("12.5%");
    expect(formatPercent(0)).toBe("0.0%");
  });

  test("respects custom digits", () => {
    expect(formatPercent(12.567, 2)).toBe("12.57%");
  });

  test("handles null/undefined gracefully", () => {
    expect(formatPercent(null)).toBe("-");
    expect(formatPercent(undefined)).toBe("-");
  });
});

describe("formatDate", () => {
  test("returns a non-empty string for valid ISO date", () => {
    const result = formatDate("2023-06-15T00:00:00.000Z");
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
});
