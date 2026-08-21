import dealsData from "@/data/deals.json";
import { simulateRequest } from "./apiSimulator";

/**
 * dealService owns ALL business logic for deals: filtering, sorting,
 * pagination. UI components never touch dealsData.json directly.
 */

function applyFilters(deals, filters = {}) {
  const { search, industry, riskLevel, minRoi, maxRoi, minInvestment, maxInvestment, stage } = filters;
  return deals.filter((d) => {
    if (search) {
      const q = search.toLowerCase();
      const hit =
        d.companyName.toLowerCase().includes(q) ||
        d.industry.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.stage.toLowerCase().includes(q);
      if (!hit) return false;
    }
    if (industry && industry !== "All" && d.industry !== industry) return false;
    if (riskLevel && riskLevel !== "All" && d.riskLevel !== riskLevel) return false;
    if (stage && stage !== "All" && d.stage !== stage) return false;
    if (minRoi != null && d.roi < minRoi) return false;
    if (maxRoi != null && d.roi > maxRoi) return false;
    if (minInvestment != null && d.investmentAsk < minInvestment) return false;
    if (maxInvestment != null && d.investmentAsk > maxInvestment) return false;
    return true;
  });
}

function applySort(deals, sortBy = "roi_desc") {
  const sorted = [...deals];
  switch (sortBy) {
    case "roi_desc": return sorted.sort((a, b) => b.roi - a.roi);
    case "roi_asc": return sorted.sort((a, b) => a.roi - b.roi);
    case "investment_desc": return sorted.sort((a, b) => b.investmentAsk - a.investmentAsk);
    case "investment_asc": return sorted.sort((a, b) => a.investmentAsk - b.investmentAsk);
    case "newest": return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    default: return sorted;
  }
}

export const dealService = {
  /** Paginated, filtered, sorted list — the "GET /deals" equivalent. */
  async list({ filters = {}, sortBy = "roi_desc", page = 1, pageSize = 12, errorRate = 0 } = {}) {
    return simulateRequest(() => {
      const filtered = applySort(applyFilters(dealsData, filters), sortBy);
      const start = (page - 1) * pageSize;
      const pageItems = filtered.slice(start, start + pageSize);
      return {
        items: pageItems,
        total: filtered.length,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
      };
    }, { errorRate });
  },

  /** Single deal — the "GET /deals/:id" equivalent. */
  async getById(id) {
    return simulateRequest(() => {
      const deal = dealsData.find((d) => d.id === id);
      if (!deal) throw new Error(`Deal ${id} not found`);
      return deal;
    }, { minMs: 200, maxMs: 500 });
  },

  /** All distinct industries/stages, for filter dropdowns. */
  async getFacets() {
    return simulateRequest(() => ({
      industries: Array.from(new Set(dealsData.map((d) => d.industry))).sort(),
      stages: Array.from(new Set(dealsData.map((d) => d.stage))).sort(),
      riskLevels: ["Low", "Medium", "High"],
    }), { minMs: 150, maxMs: 300 });
  },

  /** Aggregate stats used on the investor dashboard overview. */
  async getSummary() {
    return simulateRequest(() => {
      const total = dealsData.length;
      const active = dealsData.filter((d) => d.status === "Open" || d.status === "Closing Soon").length;
      const totalInvested = dealsData.reduce((s, d) => s + d.investmentAsk * (d.raisedPct / 100), 0);
      const avgRoi = dealsData.reduce((s, d) => s + d.roi, 0) / total;
      const riskDistribution = ["Low", "Medium", "High"].map((level) => ({
        name: level,
        value: dealsData.filter((d) => d.riskLevel === level).length,
      }));
      const industryDistribution = Array.from(
        dealsData.reduce((map, d) => map.set(d.industry, (map.get(d.industry) || 0) + 1), new Map())
      ).map(([name, value]) => ({ name, value }));

      const monthly = Array.from({ length: 12 }, (_, m) => ({
        month: `M${m + 1}`,
        value: Math.round(
          dealsData.reduce((sum, d) => sum + (d.growthHistory[m]?.value || 0), 0) / total
        ),
      }));

      const rois = dealsData.map((d) => d.roi);
      const minRoi = Math.min(...rois);
      const maxRoi = Math.max(...rois);
      const openDeals = dealsData.filter((d) => d.status === "Open").length;
      const closingSoon = dealsData.filter((d) => d.status === "Closing Soon").length;

      return {
        totalInvestments: Math.round(totalInvested),
        activeDeals: active,
        openDeals,
        closingSoon,
        avgRoi: Number(avgRoi.toFixed(2)),
        minRoi: Number(minRoi.toFixed(1)),
        maxRoi: Number(maxRoi.toFixed(1)),
        riskDistribution,
        industryDistribution,
        investmentGrowth: monthly,
      };
    });
  },
};
