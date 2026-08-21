/**
 * Replaces AI-generated company names (e.g. "NovaVentures 001") with
 * realistic Indian startup names, and fixes description inconsistencies
 * where the description stage doesn't match the actual stage field.
 */
const fs = require("fs");
const path = require("path");

const NAMES = [
  "Kiraana Connect", "ZestMoney", "Agnikul Cosmos", "Zetwerk", "Licious",
  "Purplle", "Spinny", "Slice", "Groww", "Razorpay",
  "Meesho", "Nykaa Fashion", "Delhivery Express", "Moglix", "Udaan Trade",
  "Cred Circle", "Khatabook", "OkCredit", "Juspay", "Setu API",
  "Yulu Bikes", "Ola Electric", "Bounce Infinity", "Rapido Moto", "Porter Logistics",
  "Shiprocket", "Ecom Express", "Shadowfax", "Xpressbees", "Delhivery Plus",
  "Vedantu", "Unacademy Pro", "Byju's Tutor", "Classplus", "Teachmint",
  "Healthifyme", "Pristyn Care", "Mfine Health", "Practo Plus", "Portea Medical",
  "Ninjacart", "DeHaat Agri", "Gramophone", "AgroStar", "BigHaat",
  "Aye Finance", "Lendingkart", "Indifi Capital", "Kinara Capital", "NeoGrowth",
  "Cashfree", "PayU India", "BharatPe", "PhonePe Biz", "Paytm Merchant",
  "Infra.Market", "Zetwerk Mfg", "Stanza Living", "NoBroker", "Square Yards",
  "Mamaearth", "Wow Skin", "Plum Goodness", "mCaffeine", "Minimalist",
  "Lenskart Pro", "Wakefit", "Pepperfry", "Urban Ladder", "Livspace",
  "Dunzo Daily", "Swiggy Instamart", "Zepto Express", "Blinkit Now", "Milkbasket",
  "Acko General", "Digit Insurance", "Turtlemint", "Coverfox", "PolicyBazaar SME",
  "Chargebee", "Freshworks SMB", "Zoho Creator", "Leadsquared", "Capillary Tech",
  "Pixxel Space", "Skyroot Aerospace", "Bellatrix Orbital", "GalaxEye", "Dhruva Space",
];

const DESCRIPTIONS = {
  Seed: (industry, city) =>
    `Early-stage ${industry} startup based in ${city}, building core product with initial traction and a focused founding team.`,
  "Series A": (industry, city) =>
    `${industry} company in ${city} with proven product-market fit, scaling its go-to-market motion and expanding the team.`,
  "Series B": (industry, city) =>
    `Growth-stage ${industry} business headquartered in ${city}, accelerating revenue expansion and entering new geographies.`,
  "Series C": (industry, city) =>
    `Late-stage ${industry} leader in ${city}, optimising unit economics and preparing for a potential public market event.`,
  Growth: (industry, city) =>
    `Profitable ${industry} operator in ${city} with strong recurring revenue, raising growth capital to deepen market share.`,
};

const dataPath = path.join(__dirname, "../src/data/deals.json");
const deals = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const updated = deals.map((deal, i) => {
  const name = NAMES[i] || deal.companyName;
  const descFn = DESCRIPTIONS[deal.stage] || DESCRIPTIONS["Series A"];
  return {
    ...deal,
    companyName: name,
    description: descFn(deal.industry, deal.city),
  };
});

fs.writeFileSync(dataPath, JSON.stringify(updated, null, 2));
console.log(`Updated ${updated.length} deals with realistic names and descriptions.`);
