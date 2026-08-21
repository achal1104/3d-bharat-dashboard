import investorsData from "@/data/investors.json";
import dealsData from "@/data/deals.json";
import { simulateRequest } from "./apiSimulator";

export const investorService = {
  async list() {
    return simulateRequest(() => investorsData);
  },

  async getById(id) {
    return simulateRequest(() => {
      const inv = investorsData.find((i) => i.id === id);
      if (!inv) throw new Error(`Investor ${id} not found`);
      return inv;
    });
  },

  /** Corporate-facing analytics: funding raised, investor count, conversion, trend. */
  async getCorporateAnalytics() {
    return simulateRequest(() => {
      const totalFundingRaised = dealsData.reduce(
        (s, d) => s + d.investmentAsk * (d.raisedPct / 100), 0
      );
      const investorCount = investorsData.length;
      const closedDeals = dealsData.filter((d) => d.status === "Closed").length;
      const conversionRate = Number(((closedDeals / dealsData.length) * 100).toFixed(1));

      const fundingTrend = Array.from({ length: 12 }, (_, m) => ({
        month: `M${m + 1}`,
        value: Math.round(
          dealsData.reduce((sum, d) => sum + (d.growthHistory[m]?.value || 0), 0)
        ),
      }));

      const byIndustry = Array.from(
        dealsData.reduce((map, d) => {
          const raised = d.investmentAsk * (d.raisedPct / 100);
          map.set(d.industry, (map.get(d.industry) || 0) + raised);
          return map;
        }, new Map())
      ).map(([name, value]) => ({ name, value: Math.round(value) }));

      return {
        totalFundingRaised: Math.round(totalFundingRaised),
        investorCount,
        conversionRate,
        fundingTrend,
        byIndustry,
      };
    });
  },
};
