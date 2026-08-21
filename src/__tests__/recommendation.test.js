import { scoreDeal, rankDeals } from "@/utils/recommendation";

const baseInvestor = {
  id: "inv-1",
  riskAppetite: "Medium",
  preferredIndustries: ["FinTech", "HealthTech"],
  budgetMin: 500000,
  budgetMax: 5000000,
};

const baseDeal = {
  id: "deal-1",
  riskLevel: "Medium",
  industry: "FinTech",
  roi: 20,
  minTicket: 1000000,
  investmentAsk: 10000000,
};

describe("scoreDeal", () => {
  test("perfect match returns high score", () => {
    const result = scoreDeal(baseDeal, baseInvestor);
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.breakdown.risk).toBe(100);
    expect(result.breakdown.industry).toBe(100);
    expect(result.breakdown.budget).toBe(100);
  });

  test("risk mismatch by 1 level reduces risk score to 55", () => {
    const result = scoreDeal({ ...baseDeal, riskLevel: "High" }, baseInvestor);
    expect(result.breakdown.risk).toBe(55);
  });

  test("risk mismatch by 2 levels reduces risk score to 15", () => {
    const result = scoreDeal({ ...baseDeal, riskLevel: "Low" }, { ...baseInvestor, riskAppetite: "High" });
    expect(result.breakdown.risk).toBe(15);
  });

  test("industry not in preferred list returns 20", () => {
    const result = scoreDeal({ ...baseDeal, industry: "Logistics" }, baseInvestor);
    expect(result.breakdown.industry).toBe(20);
  });

  test("empty preferred industries returns 50", () => {
    const result = scoreDeal(baseDeal, { ...baseInvestor, preferredIndustries: [] });
    expect(result.breakdown.industry).toBe(50);
  });

  test("minTicket below budget range reduces budget score", () => {
    const result = scoreDeal({ ...baseDeal, minTicket: 100000 }, baseInvestor);
    expect(result.breakdown.budget).toBeLessThan(100);
    expect(result.breakdown.budget).toBeGreaterThanOrEqual(0);
  });

  test("minTicket above budget range reduces budget score", () => {
    const result = scoreDeal({ ...baseDeal, minTicket: 10000000 }, baseInvestor);
    expect(result.breakdown.budget).toBeLessThan(100);
  });

  test("roi of 30 returns 100 roi score", () => {
    const result = scoreDeal({ ...baseDeal, roi: 30 }, baseInvestor);
    expect(result.breakdown.roi).toBe(100);
  });

  test("roi of 0 returns 0 roi score", () => {
    const result = scoreDeal({ ...baseDeal, roi: 0 }, baseInvestor);
    expect(result.breakdown.roi).toBe(0);
  });

  test("very high roi (60%) is penalized but stays >= 60", () => {
    const result = scoreDeal({ ...baseDeal, roi: 60 }, baseInvestor);
    expect(result.breakdown.roi).toBeGreaterThanOrEqual(60);
    expect(result.breakdown.roi).toBeLessThan(100);
  });

  test("score is between 0 and 100", () => {
    const result = scoreDeal(baseDeal, baseInvestor);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
  });

  test("breakdown fields sum to approximately the total score", () => {
    const result = scoreDeal(baseDeal, baseInvestor);
    const { risk, industry, budget, roi } = result.breakdown;
    const expected = Math.round(risk * 0.25 + industry * 0.3 + budget * 0.25 + roi * 0.2);
    expect(result.score).toBe(expected);
  });
});

describe("rankDeals", () => {
  const deals = [
    { ...baseDeal, id: "d1", riskLevel: "High", industry: "Logistics", roi: 5 },
    { ...baseDeal, id: "d2", riskLevel: "Medium", industry: "FinTech", roi: 20 },
    { ...baseDeal, id: "d3", riskLevel: "Low", industry: "HealthTech", roi: 15 },
  ];

  test("returns same number of items as input", () => {
    const ranked = rankDeals(deals, baseInvestor);
    expect(ranked).toHaveLength(3);
  });

  test("best matching deal is first", () => {
    const ranked = rankDeals(deals, baseInvestor);
    expect(ranked[0].deal.id).toBe("d2");
  });

  test("scores are in descending order", () => {
    const ranked = rankDeals(deals, baseInvestor);
    for (let i = 0; i < ranked.length - 1; i++) {
      expect(ranked[i].match.score).toBeGreaterThanOrEqual(ranked[i + 1].match.score);
    }
  });

  test("each item has deal and match properties", () => {
    const ranked = rankDeals(deals, baseInvestor);
    ranked.forEach(({ deal, match }) => {
      expect(deal).toBeDefined();
      expect(match.score).toBeDefined();
      expect(match.breakdown).toBeDefined();
    });
  });

  test("empty deals array returns empty array", () => {
    expect(rankDeals([], baseInvestor)).toEqual([]);
  });
});
