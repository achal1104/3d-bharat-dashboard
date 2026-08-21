"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";
import { fetchCorporateAnalytics } from "@/store/slices/investorsSlice";
import { Card, CardHeader, CardBody, TiltCard } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatINR, formatPercent } from "@/utils/format";
import { ICON_STYLES, BAR_STYLES } from "@/utils/tones";
import { Coins, Users, Percent, TrendingUp, BarChart3 } from "lucide-react";

export default function CorporatePage() {
  const dispatch = useDispatch();
  const { corporateAnalytics, corporateError } = useSelector((s) => s.investors);

  useEffect(() => {
    dispatch(fetchCorporateAnalytics());
  }, [dispatch]);

  const loading = !corporateAnalytics && !corporateError;

  if (corporateError) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-500/10">
          <BarChart3 size={22} className="text-rose-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Failed to load analytics</p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{corporateError}</p>
        </div>
        <button
          onClick={() => dispatch(fetchCorporateAnalytics())}
          className="mt-1 rounded-lg bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-xl2 border border-slate-200/70 bg-gradient-to-br from-brand-600 via-brand-700 to-ink-900 px-6 py-7 shadow-glow-brand dark:border-white/[0.06] sm:px-8">
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-gold-400/20 blur-3xl" />
        <BarChart3 size={140} strokeWidth={1} className="pointer-events-none absolute -right-4 bottom-0 text-white/[0.08]" />
        <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-200">
          <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Corporate Analytics
        </div>
        <h1 className="relative mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">Corporate Dashboard</h1>
        <p className="relative mt-1.5 max-w-lg text-sm text-brand-100/80">
          Fundraising performance and investor engagement analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={Coins}
          label="Total Funding Raised"
          tone="brand"
          value={loading ? null : formatINR(corporateAnalytics.totalFundingRaised)}
          delay={0}
        />
        <StatCard
          icon={Users}
          label="Investor Count"
          tone="gold"
          value={loading ? null : corporateAnalytics.investorCount}
          delay={60}
        />
        <StatCard
          icon={Percent}
          label="Conversion Rate"
          tone="emerald"
          value={loading ? null : formatPercent(corporateAnalytics.conversionRate)}
          delay={120}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader icon={TrendingUp} tone="emerald" title="Funding Trend" subtitle="Monthly aggregate funding" />
          <CardBody>
            {loading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <div
                role="img"
                aria-label={`Line chart: monthly aggregate funding trend over ${corporateAnalytics.fundingTrend.length} months, total funding raised ${formatINR(corporateAnalytics.totalFundingRaised)}.`}
              >
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={corporateAnalytics.fundingTrend}>
                  <defs>
                    <linearGradient id="fundingFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
                  <YAxis tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 11 }} width={70} stroke="currentColor" className="text-slate-400" />
                  <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid rgba(16,185,129,0.2)", boxShadow: "0 12px 32px -8px rgba(16,185,129,0.25)" }} />
                  <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2.5} dot={false} animationDuration={600} />
                </LineChart>
              </ResponsiveContainer>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader icon={BarChart3} tone="brand" title="Funding by Industry" subtitle="Total raised per sector" />
          <CardBody>
            {loading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <div
                role="img"
                aria-label={`Horizontal bar chart: total funding raised per industry across ${corporateAnalytics.byIndustry.length} sectors.`}
              >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={corporateAnalytics.byIndustry} layout="vertical" margin={{ left: 20 }}>
                  <defs>
                    <linearGradient id="fundBarFill" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6c5ce8" />
                      <stop offset="100%" stopColor="#a59df8" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
                  <XAxis type="number" tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 10 }} stroke="currentColor" className="text-slate-400" />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={72} stroke="currentColor" className="text-slate-400" />
                  <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid rgba(108,92,232,0.15)", boxShadow: "0 12px 32px -8px rgba(29,23,78,0.25)" }} />
                  <Bar dataKey="value" fill="url(#fundBarFill)" radius={[0, 6, 6, 0]} animationDuration={600} />
                </BarChart>
              </ResponsiveContainer>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tone = "brand", delay = 0 }) {
  return (
    <TiltCard tiltMax={6} glow={tone} className="animate-pop-in group/card" style={{ animationDelay: `${delay}ms` }}>
      <CardBody className="relative overflow-hidden">
        <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${BAR_STYLES[tone]}`} />
        <Icon
          size={72}
          strokeWidth={1}
          className="pointer-events-none absolute -right-3 -top-3 rotate-12 text-slate-900/[0.03] transition-transform duration-500 group-hover/card:rotate-6 group-hover/card:scale-110 dark:text-white/[0.04]"
        />
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {label}
            </p>
            {value == null ? (
              <Skeleton className="mt-3 h-8 w-24" />
            ) : (
              <p className="mt-1.5 truncate text-[28px] font-bold leading-none tracking-tight text-slate-900 dark:text-white">
                {value}
              </p>
            )}
          </div>
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white transition-transform duration-300 group-hover/card:scale-110 group-hover/card:rotate-3 ${ICON_STYLES[tone]}`}
          >
            <Icon size={19} />
          </div>
        </div>
      </CardBody>
    </TiltCard>
  );
}
