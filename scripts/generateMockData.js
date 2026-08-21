/**
 * Generates deterministic mock datasets (deals + investors) so the whole
 * app runs with zero backend APIs. Re-run with `npm run gen:data`.
 */
const fs = require("fs");
const path = require("path");

// Simple seeded RNG so data is stable across runs/builds.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const range = (min, max) => Math.round(min + rand() * (max - min));
const rangeF = (min, max, d = 1) => Number((min + rand() * (max - min)).toFixed(d));

const industries = [
  "FinTech", "HealthTech", "AgriTech", "EdTech", "CleanEnergy",
  "E-Commerce", "SaaS", "Logistics", "AI/ML", "Real Estate",
  "Manufacturing", "D2C Consumer",
];
const stages = ["Seed", "Series A", "Series B", "Series C", "Growth"];
const riskLevels = ["Low", "Medium", "High"];
const cities = ["Mumbai", "Bengaluru", "Pune", "Delhi NCR", "Hyderabad", "Chennai", "Ahmedabad", "Jaipur"];
const companyPrefixes = ["Nova", "Bharat", "Vertex", "Prime", "Sky", "Terra", "Zen", "Neo", "Orbit", "Lumen", "Astra", "Wave", "Peak", "Vivid", "Aster", "Crest"];
const companySuffixes = ["Labs", "Works", "Technologies", "Systems", "Ventures", "Solutions", "Industries", "Networks", "Dynamics", "Group"];

function makeCompanyName(i) {
  return `${pick(companyPrefixes)}${pick(companySuffixes)} ${String(i).padStart(3, "0")}`;
}

function generateDeals(count) {
  const deals = [];
  for (let i = 1; i <= count; i++) {
    const industry = pick(industries);
    const risk = pick(riskLevels);
    const roi = risk === "Low" ? rangeF(8, 16) : risk === "Medium" ? rangeF(14, 26) : rangeF(20, 45);
    const investmentAsk = range(10, 500) * 100000; // in INR
    const raisedPct = range(10, 100);
    const monthsAgo = range(0, 24);
    const createdAt = new Date();
    createdAt.setMonth(createdAt.getMonth() - monthsAgo);

    const growth = Array.from({ length: 12 }, (_, m) => ({
      month: m + 1,
      value: Math.round(investmentAsk * (raisedPct / 100) * (0.4 + (m / 11) * 0.6 + rangeF(-0.05, 0.05, 2))),
    }));

    deals.push({
      id: `deal-${i}`,
      companyName: makeCompanyName(i),
      industry,
      stage: pick(stages),
      city: pick(cities),
      riskLevel: risk,
      roi,
      investmentAsk,
      raisedPct,
      minTicket: range(1, 10) * 100000,
      employeeCount: range(5, 500),
      foundedYear: 2024 - range(1, 12),
      description: `A ${industry.toLowerCase()} company operating in the ${pick(stages).toLowerCase()} stage, focused on scalable growth across ${pick(cities)} and beyond.`,
      financials: {
        revenue: range(5, 800) * 100000,
        ebitdaMargin: rangeF(-10, 35),
        burnRate: range(2, 60) * 100000,
        valuation: range(20, 5000) * 100000,
      },
      riskFactors: [
        "Market competition",
        "Regulatory changes",
        "Execution risk",
        "Customer concentration",
      ].filter(() => rand() > 0.5),
      growthHistory: growth,
      createdAt: createdAt.toISOString(),
      status: pick(["Open", "Open", "Open", "Closing Soon", "Closed"]),
    });
  }
  return deals;
}

function generateInvestors(count) {
  const investors = [];
  const firstNames = ["Aarav", "Vivaan", "Ishaan", "Kabir", "Rohan", "Ananya", "Diya", "Meera", "Zara", "Aisha", "Arjun", "Neha", "Rahul", "Priya", "Karan", "Simran", "Vikram", "Tara"];
  const lastNames = ["Sharma", "Verma", "Patel", "Reddy", "Iyer", "Nair", "Gupta", "Kapoor", "Bose", "Menon", "Malhotra", "Chopra"];
  for (let i = 1; i <= count; i++) {
    investors.push({
      id: `inv-${i}`,
      name: `${pick(firstNames)} ${pick(lastNames)}`,
      type: pick(["Angel", "VC Firm", "Family Office", "Corporate"]),
      preferredIndustries: Array.from(new Set([pick(industries), pick(industries)])),
      riskAppetite: pick(riskLevels),
      budgetMin: range(1, 20) * 100000,
      budgetMax: range(20, 1000) * 100000,
      totalInvested: range(50, 5000) * 100000,
      activeDeals: range(1, 15),
      city: pick(cities),
      joinedYear: 2016 + range(0, 8),
    });
  }
  return investors;
}

const deals = generateDeals(85);
const investors = generateInvestors(16);

const outDir = path.join(__dirname, "..", "src", "data");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "deals.json"), JSON.stringify(deals, null, 2));
fs.writeFileSync(path.join(outDir, "investors.json"), JSON.stringify(investors, null, 2));

console.log(`Generated ${deals.length} deals and ${investors.length} investors -> src/data/`);
