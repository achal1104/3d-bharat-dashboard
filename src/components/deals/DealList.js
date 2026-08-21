"use client";
import { Card, CardBody } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import DealCard from "./DealCard";
import { PackageSearch, AlertTriangle } from "lucide-react";

export default function DealList({ deals, ranked, status, error, onRetry, onReset }) {
  // Build a lookup so DealCard can show match scores when explorer is in "Best Match" mode
  const scoreMap = ranked
    ? Object.fromEntries(ranked.map(({ deal, match }) => [deal.id, match]))
    : null;
  if (status === "loading") {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardBody className="space-y-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-8 w-full" />
            </CardBody>
          </Card>
        ))}
      </div>
    );
  }

  if (status === "failed") {
    return (
      <Card>
        <CardBody className="flex flex-col items-center gap-3 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-500/10">
            <AlertTriangle size={22} className="text-rose-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Something went wrong</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{error}</p>
          </div>
          <button
            onClick={onRetry}
            className="mt-1 rounded-lg bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            Retry
          </button>
        </CardBody>
      </Card>
    );
  }

  if (!deals?.length) {
    return (
      <Card>
        <CardBody className="flex flex-col items-center gap-3 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/[0.05]">
            <PackageSearch size={22} className="text-slate-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No deals match your filters</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Try widening your search or resetting filters.</p>
          </div>
          {onReset && (
            <button
              onClick={onReset}
              className="mt-1 rounded-lg border border-slate-200/80 px-4 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
            >
              Reset Filters
            </button>
          )}
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {deals.map((deal) => (
        <DealCard
          key={deal.id}
          deal={deal}
          matchScore={scoreMap?.[deal.id]?.score}
          matchBreakdown={scoreMap?.[deal.id]?.breakdown}
        />
      ))}
    </div>
  );
}
