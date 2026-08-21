"use client";
import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeals, fetchFacets, setPage, resetFilters } from "@/store/slices/dealsSlice";
import { fetchInvestors } from "@/store/slices/investorsSlice";
import { rankDeals } from "@/utils/recommendation";
import DealFilters from "@/components/deals/DealFilters";
import DealList from "@/components/deals/DealList";
import Pagination from "@/components/deals/Pagination";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function DealExplorerPage() {
  const dispatch = useDispatch();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { items, filters, sortBy, page, pageSize, total, totalPages, status, error } = useSelector(
    (s) => s.deals
  );
  const { list: investors, activeInvestorId } = useSelector((s) => s.investors);

  useEffect(() => {
    dispatch(fetchFacets());
    dispatch(fetchInvestors());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchDeals({ filters, sortBy, page, pageSize }));
  }, [dispatch, filters, sortBy, page, pageSize]);

  // Client-side match-score sort: when sortBy === "match_score", re-rank
  // the current page items using the active investor profile.
  const activeInvestor = investors.find((i) => i.id === activeInvestorId);
  const rankedItems = useMemo(() => {
    if (sortBy !== "match_score" || !activeInvestor || !items.length) return null;
    return rankDeals(items, activeInvestor);
  }, [items, sortBy, activeInvestor]);
  const displayItems = rankedItems ? rankedItems.map(({ deal }) => deal) : items;

  const activeFilterCount = [
    filters.search,
    filters.industry !== "All" && filters.industry,
    filters.riskLevel !== "All" && filters.riskLevel,
    filters.stage !== "All" && filters.stage,
    filters.minRoi != null,
    filters.maxRoi != null,
    filters.minInvestment != null,
    filters.maxInvestment != null,
  ].filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow-brand">
            <Search size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Deal Explorer</h1>
            <p className="hidden text-sm text-slate-500 dark:text-slate-400 sm:block">
              Search, filter, and sort across the full deal book.
            </p>
          </div>
        </div>

        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className="relative flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-ink-800/80 dark:text-slate-200 dark:hover:bg-white/5 lg:hidden"
        >
          {filtersOpen ? <X size={15} /> : <SlidersHorizontal size={15} />}
          <span>{filtersOpen ? "Close" : "Filters"}</span>
          {activeFilterCount > 0 && !filtersOpen && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {filtersOpen && (
        <div className="lg:hidden">
          <DealFilters onClose={() => setFiltersOpen(false)} />
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <div className="hidden lg:block lg:sticky lg:top-20 lg:self-start">
          <DealFilters />
        </div>

        <div className="space-y-4">
          {total > 0 && status !== "loading" && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {total} deal{total !== 1 ? "s" : ""} found
              {sortBy === "match_score" && activeInvestor && (
                <span className="ml-1 text-brand-600 dark:text-brand-400">
                  · ranked by match for {activeInvestor.name}
                </span>
              )}
            </p>
          )}
          <DealList
            deals={displayItems}
            ranked={rankedItems}
            status={status}
            error={error}
            onRetry={() => dispatch(fetchDeals({ filters, sortBy, page, pageSize }))}
            onReset={() => dispatch(resetFilters())}
          />
          <Pagination page={page} totalPages={totalPages} total={total} onChange={(p) => dispatch(setPage(p))} />
        </div>
      </div>
    </div>
  );
}
