/**
 * Tests for dealService filtering, sorting, and pagination.
 * We test the pure logic by calling the service and checking results.
 * The 300-800ms delay is real but jest has a 5s default timeout.
 */
import { dealService } from "@/services/dealService";

describe("dealService.list", () => {
  test("returns items, total, page, totalPages", async () => {
    const result = await dealService.list({ page: 1, pageSize: 10 });
    expect(result.items).toBeDefined();
    expect(result.total).toBeGreaterThan(0);
    expect(result.page).toBe(1);
    expect(result.totalPages).toBeGreaterThanOrEqual(1);
  }, 10000);

  test("pagination returns correct page slice", async () => {
    const page1 = await dealService.list({ page: 1, pageSize: 5 });
    const page2 = await dealService.list({ page: 2, pageSize: 5 });
    expect(page1.items).toHaveLength(5);
    expect(page2.items).toHaveLength(5);
    expect(page1.items[0].id).not.toBe(page2.items[0].id);
  }, 10000);

  test("search filter narrows results", async () => {
    const all = await dealService.list({ page: 1, pageSize: 100 });
    const firstCompany = all.items[0].companyName;
    const filtered = await dealService.list({
      filters: { search: firstCompany.substring(0, 5) },
      page: 1,
      pageSize: 100,
    });
    expect(filtered.total).toBeLessThanOrEqual(all.total);
    expect(filtered.total).toBeGreaterThan(0);
  }, 10000);

  test("industry filter returns only matching industry", async () => {
    const result = await dealService.list({
      filters: { industry: "FinTech" },
      page: 1,
      pageSize: 100,
    });
    result.items.forEach((d) => expect(d.industry).toBe("FinTech"));
  }, 10000);

  test("riskLevel filter returns only matching risk", async () => {
    const result = await dealService.list({
      filters: { riskLevel: "Low" },
      page: 1,
      pageSize: 100,
    });
    result.items.forEach((d) => expect(d.riskLevel).toBe("Low"));
  }, 10000);

  test("minRoi filter excludes deals below threshold", async () => {
    const result = await dealService.list({
      filters: { minRoi: 25 },
      page: 1,
      pageSize: 100,
    });
    result.items.forEach((d) => expect(d.roi).toBeGreaterThanOrEqual(25));
  }, 10000);

  test("roi_desc sort returns highest ROI first", async () => {
    const result = await dealService.list({ sortBy: "roi_desc", page: 1, pageSize: 20 });
    for (let i = 0; i < result.items.length - 1; i++) {
      expect(result.items[i].roi).toBeGreaterThanOrEqual(result.items[i + 1].roi);
    }
  }, 10000);

  test("roi_asc sort returns lowest ROI first", async () => {
    const result = await dealService.list({ sortBy: "roi_asc", page: 1, pageSize: 20 });
    for (let i = 0; i < result.items.length - 1; i++) {
      expect(result.items[i].roi).toBeLessThanOrEqual(result.items[i + 1].roi);
    }
  }, 10000);

  test("combined filters work together", async () => {
    const result = await dealService.list({
      filters: { industry: "FinTech", riskLevel: "Low", minRoi: 10 },
      page: 1,
      pageSize: 100,
    });
    result.items.forEach((d) => {
      expect(d.industry).toBe("FinTech");
      expect(d.riskLevel).toBe("Low");
      expect(d.roi).toBeGreaterThanOrEqual(10);
    });
  }, 10000);

  test("no-match filter returns empty items and total 0", async () => {
    const result = await dealService.list({
      filters: { minRoi: 9999 },
      page: 1,
      pageSize: 12,
    });
    expect(result.items).toHaveLength(0);
    expect(result.total).toBe(0);
  }, 10000);
});

describe("dealService.getById", () => {
  test("returns correct deal for valid id", async () => {
    const list = await dealService.list({ page: 1, pageSize: 1 });
    const id = list.items[0].id;
    const deal = await dealService.getById(id);
    expect(deal.id).toBe(id);
  }, 10000);

  test("throws for invalid id", async () => {
    await expect(dealService.getById("invalid-id-xyz")).rejects.toThrow();
  }, 10000);
});

describe("dealService.getFacets", () => {
  test("returns industries, stages, riskLevels arrays", async () => {
    const facets = await dealService.getFacets();
    expect(Array.isArray(facets.industries)).toBe(true);
    expect(Array.isArray(facets.stages)).toBe(true);
    expect(facets.riskLevels).toEqual(["Low", "Medium", "High"]);
    expect(facets.industries.length).toBeGreaterThan(0);
  }, 10000);
});

describe("dealService.getSummary", () => {
  test("returns all required summary fields", async () => {
    const summary = await dealService.getSummary();
    expect(summary.totalInvestments).toBeGreaterThan(0);
    expect(summary.activeDeals).toBeGreaterThan(0);
    expect(summary.avgRoi).toBeGreaterThan(0);
    expect(Array.isArray(summary.riskDistribution)).toBe(true);
    expect(Array.isArray(summary.industryDistribution)).toBe(true);
    expect(Array.isArray(summary.investmentGrowth)).toBe(true);
    expect(summary.investmentGrowth).toHaveLength(12);
  }, 10000);
});
