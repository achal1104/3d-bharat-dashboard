"use client";
import { useState, useEffect, useCallback, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { Card, CardBody } from "@/components/ui/Card";
import { useDebounce } from "@/hooks/useDebounce";
import { setFilters, setSortBy, resetFilters } from "@/store/slices/dealsSlice";

const SORT_OPTIONS = [
  { value: "roi_desc", label: "ROI: High to Low" },
  { value: "roi_asc", label: "ROI: Low to High" },
  { value: "investment_desc", label: "Investment: High to Low" },
  { value: "investment_asc", label: "Investment: Low to High" },
  { value: "newest", label: "Newest First" },
  { value: "match_score", label: "Best Match" },
];

export default function DealFilters({ onClose }) {
  const dispatch = useDispatch();
  const { filters, sortBy, facets } = useSelector((s) => s.deals);
  const [searchInput, setSearchInput] = useState(filters.search);
  const [roiMin, setRoiMin] = useState("");
  const [roiMax, setRoiMax] = useState("");
  const [invMin, setInvMin] = useState("");
  const [invMax, setInvMax] = useState("");
  const debouncedSearch = useDebounce(searchInput, 350);

  // Sync local inputs when Redux filters are reset externally (e.g. from DealList "Reset Filters")
  useEffect(() => {
    if (!filters.search) setSearchInput("");
    if (filters.minRoi == null) setRoiMin("");
    if (filters.maxRoi == null) setRoiMax("");
    if (filters.minInvestment == null) setInvMin("");
    if (filters.maxInvestment == null) setInvMax("");
  }, [filters.search, filters.minRoi, filters.maxRoi, filters.minInvestment, filters.maxInvestment]);

  useEffect(() => {
    dispatch(setFilters({ search: debouncedSearch }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Stable handlers so <Select> (memoized below) doesn't re-render on every
  // keystroke in the search box — only when the relevant filter actually changes.
  const onIndustryChange = useCallback((v) => dispatch(setFilters({ industry: v })), [dispatch]);
  const onRiskChange = useCallback((v) => dispatch(setFilters({ riskLevel: v })), [dispatch]);
  const onStageChange = useCallback((v) => dispatch(setFilters({ stage: v })), [dispatch]);
  const onSortChange = useCallback((v) => dispatch(setSortBy(v)), [dispatch]);
  const onMinRoiChange = useCallback(
    (e) => { setRoiMin(e.target.value); dispatch(setFilters({ minRoi: e.target.value ? Number(e.target.value) : null })); },
    [dispatch]
  );
  const onMaxRoiChange = useCallback(
    (e) => { setRoiMax(e.target.value); dispatch(setFilters({ maxRoi: e.target.value ? Number(e.target.value) : null })); },
    [dispatch]
  );
  const onMinInvestmentChange = useCallback(
    (e) => { setInvMin(e.target.value); dispatch(setFilters({ minInvestment: e.target.value ? Number(e.target.value) * 100000 : null })); },
    [dispatch]
  );
  const onMaxInvestmentChange = useCallback(
    (e) => { setInvMax(e.target.value); dispatch(setFilters({ maxInvestment: e.target.value ? Number(e.target.value) * 100000 : null })); },
    [dispatch]
  );
  const onReset = useCallback(() => {
    setSearchInput("");
    setRoiMin(""); setRoiMax("");
    setInvMin(""); setInvMax("");
    dispatch(resetFilters());
    onClose?.();
  }, [dispatch, onClose]);

  return (
    <Card>
      <CardBody className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
          <SlidersHorizontal size={15} className="text-brand-500" /> Filters
        </div>

        <div className="relative">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="deal-search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search company, industry, city…"
            aria-label="Search deals"
            className="w-full rounded-lg border border-slate-200/80 bg-white/50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03]"
          />
        </div>

        <Select
          label="Industry"
          value={filters.industry}
          onChange={onIndustryChange}
          options={["All", ...(facets.industries || [])]}
        />
        <Select
          label="Risk Level"
          value={filters.riskLevel}
          onChange={onRiskChange}
          options={["All", ...(facets.riskLevels || [])]}
        />
        <Select
          label="Stage"
          value={filters.stage}
          onChange={onStageChange}
          options={["All", ...(facets.stages || [])]}
        />

        <div>
          <label htmlFor="roi-min" className="text-xs font-medium text-slate-500 dark:text-slate-400">
            ROI Range (%)
          </label>
          <div className="mt-1 flex items-center gap-2">
            <input
              id="roi-min"
              type="number"
              placeholder="Min"
              value={roiMin}
              aria-label="Minimum ROI percent"
              className="w-full rounded-lg border border-slate-200/80 bg-white/50 px-2 py-1.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03]"
              onChange={onMinRoiChange}
            />
            <span className="text-slate-400">–</span>
            <input
              type="number"
              placeholder="Max"
              value={roiMax}
              aria-label="Maximum ROI percent"
              className="w-full rounded-lg border border-slate-200/80 bg-white/50 px-2 py-1.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03]"
              onChange={onMaxRoiChange}
            />
          </div>
        </div>

        <div>
          <label htmlFor="investment-min" className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Investment Range (₹ Lakhs)
          </label>
          <div className="mt-1 flex items-center gap-2">
            <input
              id="investment-min"
              type="number"
              placeholder="Min"
              value={invMin}
              aria-label="Minimum investment in lakhs"
              className="w-full rounded-lg border border-slate-200/80 bg-white/50 px-2 py-1.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03]"
              onChange={onMinInvestmentChange}
            />
            <span className="text-slate-400">–</span>
            <input
              type="number"
              placeholder="Max"
              value={invMax}
              aria-label="Maximum investment in lakhs"
              className="w-full rounded-lg border border-slate-200/80 bg-white/50 px-2 py-1.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03]"
              onChange={onMaxInvestmentChange}
            />
          </div>
        </div>

        <Select
          label="Sort By"
          value={sortBy}
          onChange={onSortChange}
          options={SORT_OPTIONS.map((o) => o.value)}
          renderLabel={(v) => SORT_OPTIONS.find((o) => o.value === v)?.label}
        />

        <button
          onClick={onReset}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 py-1.5 text-xs font-medium text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-white/10 dark:text-slate-300 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
        >
          <RotateCcw size={12} /> Reset Filters
        </button>
      </CardBody>
    </Card>
  );
}

// Memoized: with 5 Select instances on this panel, typing in the search box
// (which changes searchInput/debouncedSearch on this same parent) would
// otherwise re-render every dropdown on every keystroke for no reason.
const Select = memo(function Select({ label, value, onChange, options, renderLabel }) {
  const id = `filter-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-200/80 bg-white/50 px-2 py-1.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-ink-800"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {renderLabel ? renderLabel(opt) : opt}
          </option>
        ))}
      </select>
    </div>
  );
});
