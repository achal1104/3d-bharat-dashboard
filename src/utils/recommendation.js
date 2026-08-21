/**
 * Pure, memoizable scoring function: no side effects, no fetching.
 * Weighted match score (0-100) between a deal and an investor profile.
 */
const WEIGHTS = {
  risk: 0.25,
  industry: 0.3,
  budget: 0.25,
  roi: 0.2,
};

function riskScore(investorRisk, dealRisk) {
  if (investorRisk === dealRisk) return 100;
  const order = ["Low", "Medium", "High"];
  const diff = Math.abs(order.indexOf(investorRisk) - order.indexOf(dealRisk));
  return diff === 1 ? 55 : 15;
}

function industryScore(preferredIndustries, dealIndustry) {
  if (!preferredIndustries?.length) return 50;
  return preferredIndustries.includes(dealIndustry) ? 100 : 20;
}

function budgetScore(budgetMin, budgetMax, minTicket) {
  if (minTicket >= budgetMin && minTicket <= budgetMax) return 100;
  if (minTicket < budgetMin) {
    const gap = (budgetMin - minTicket) / budgetMin;
    return Math.max(0, 100 - gap * 100);
  }
  const overshoot = (minTicket - budgetMax) / budgetMax;
  return Math.max(0, 70 - overshoot * 70);
}

function roiScore(roi) {
  // Diminishing returns beyond ~30% (very high ROI often = very high risk)
  if (roi <= 30) return (roi / 30) * 100;
  return Math.max(60, 100 - (roi - 30) * 1.5);
}

/** Compute a 0-100 match score for a single deal against an investor profile. */
export function scoreDeal(deal, investorProfile) {
  const r = riskScore(investorProfile.riskAppetite, deal.riskLevel);
  const i = industryScore(investorProfile.preferredIndustries, deal.industry);
  const b = budgetScore(investorProfile.budgetMin, investorProfile.budgetMax, deal.minTicket);
  const roiS = roiScore(deal.roi);

  const total =
    r * WEIGHTS.risk + i * WEIGHTS.industry + b * WEIGHTS.budget + roiS * WEIGHTS.roi;

  return {
    dealId: deal.id,
    score: Math.round(total),
    breakdown: {
      risk: Math.round(r),
      industry: Math.round(i),
      budget: Math.round(b),
      roi: Math.round(roiS),
    },
  };
}

/** Score + sort a list of deals for an investor profile, best match first. */
export function rankDeals(deals, investorProfile) {
  return deals
    .map((deal) => ({ deal, match: scoreDeal(deal, investorProfile) }))
    .sort((a, b) => b.match.score - a.match.score);
}
