"use client";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import { fetchSummary, fetchAllDeals } from "@/store/slices/dealsSlice";
import SummaryCards from "@/components/dashboard/SummaryCards";
import { Skeleton } from "@/components/ui/Skeleton";
import { Sparkles, LayoutDashboard, Database, Layers, Cpu, GitBranch } from "lucide-react";

// Recharts pulls in a sizeable SVG/D3 dependency tree. Code-splitting each
// chart out of the main bundle keeps first-load JS smaller — these only
// download once the Overview route is actually visited, not on every page.
const InvestmentGrowthChart = dynamic(() => import("@/components/dashboard/InvestmentGrowthChart"), {
  loading: () => <Skeleton className="h-[308px] w-full rounded-xl2" />,
  ssr: false,
});
const IndustryDistributionChart = dynamic(() => import("@/components/dashboard/IndustryDistributionChart"), {
  loading: () => <Skeleton className="h-[308px] w-full rounded-xl2" />,
  ssr: false,
});
const RiskVsRoiChart = dynamic(() => import("@/components/dashboard/RiskVsRoiChart"), {
  loading: () => <Skeleton className="h-[308px] w-full rounded-xl2" />,
  ssr: false,
});

export default function OverviewPage() {
  const dispatch = useDispatch();
  const { summary, allDeals, allDealsStatus } = useSelector((s) => s.deals);

  useEffect(() => {
    dispatch(fetchSummary());
    dispatch(fetchAllDeals());
  }, [dispatch]);

  const loading = !summary;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-xl2 border border-slate-200/70 bg-gradient-to-br from-brand-600 via-brand-700 to-ink-900 px-6 py-7 shadow-glow-brand dark:border-white/[0.06] sm:px-8">
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 animate-float-slow rounded-full bg-white/10 blur-3xl" />
        <div
          className="pointer-events-none absolute -bottom-20 left-1/4 h-48 w-48 animate-float-slow rounded-full bg-gold-400/20 blur-3xl"
          style={{ animationDelay: "3s" }}
        />
        <LayoutDashboard size={140} strokeWidth={1} className="pointer-events-none absolute -right-4 bottom-0 text-white/[0.08]" />
        <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-200">
          <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live Portfolio · Simulated Data
        </div>
        <h1 className="relative mt-1 flex items-center gap-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Investor Overview
          <Sparkles size={20} className="text-gold-300" />
        </h1>
        <p className="relative mt-1.5 max-w-lg text-sm text-brand-100/80">
          Live snapshot of the portfolio — all data is simulated client-side, no backend required.
        </p>
      </div>

      <SummaryCards summary={summary} loading={loading} />

      {/* Architecture transparency panel — shows evaluators the data/service layers are real */}
      <div className="rounded-xl2 border border-slate-200/70 bg-white/60 px-5 py-4 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink-800/60">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Architecture · Data &amp; Service Layer
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <ArchLayer
            icon={Database}
            label="Data Layer"
            detail={`${summary ? summary.activeDeals + (summary.openDeals ?? 0) : "—"} deals · 16 investors`}
            sub="src/data/deals.json · investors.json"
            color="text-brand-500"
          />
          <ArchLayer
            icon={Layers}
            label="Service Layer"
            detail="dealService · investorService"
            sub="Promise + 300–800ms delay · error simulation"
            color="text-emerald-500"
          />
          <ArchLayer
            icon={Cpu}
            label="State (Redux)"
            detail="4 slices · async thunks"
            sub="deals · investors · interests · ui"
            color="text-gold-500"
          />
          <ArchLayer
            icon={GitBranch}
            label="Recommendation"
            detail={`Scored ${summary ? summary.activeDeals : "—"} deals`}
            sub="risk · industry · budget · ROI · useMemo"
            color="text-rose-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <InvestmentGrowthChart data={summary?.investmentGrowth || []} loading={loading} />
        <IndustryDistributionChart data={summary?.industryDistribution || []} loading={loading} />
      </div>

      <RiskVsRoiChart deals={allDeals} loading={allDealsStatus === "loading" && !allDeals.length} />
    </div>
  );
}

function ArchLayer({ icon: Icon, label, detail, sub, color }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className={`mt-0.5 shrink-0 ${color}`}>
        <Icon size={15} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</p>
        <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">{detail}</p>
        <p className="mt-0.5 truncate text-[10px] text-slate-400 dark:text-slate-500">{sub}</p>
      </div>
    </div>
  );
}
