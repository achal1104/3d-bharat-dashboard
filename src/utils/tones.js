/**
 * Shared "tone" color system used by stat cards across the app
 * (Investor Overview summary cards, Corporate Dashboard stat cards).
 * Centralized here so the palette can't drift between pages — previously
 * duplicated inline in SummaryCards.js and corporate/page.js.
 */
export const ICON_STYLES = {
  brand: "from-brand-500 to-brand-700 shadow-glow-brand",
  gold: "from-gold-400 to-gold-600 shadow-glow-gold",
  emerald: "from-emerald-400 to-emerald-600 shadow-glow-emerald",
  rose: "from-rose-400 to-rose-600 shadow-[0_0_0_1px_rgba(244,63,94,0.2),0_12px_36px_-8px_rgba(244,63,94,0.35)]",
};

export const BAR_STYLES = {
  brand: "from-brand-400 via-brand-500 to-brand-600",
  gold: "from-gold-300 via-gold-400 to-gold-500",
  emerald: "from-emerald-300 via-emerald-400 to-emerald-500",
  rose: "from-rose-300 via-rose-400 to-rose-500",
};

export const SPARK_STROKE = {
  brand: "#6c5ce8",
  gold: "#dc9a24",
  emerald: "#10b981",
};
