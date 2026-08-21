import { Card, CardBody, TiltCard } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatINR, formatPercent } from "@/utils/format";
import { ICON_STYLES, BAR_STYLES, SPARK_STROKE } from "@/utils/tones";
import { Wallet, Briefcase, TrendingUp, ShieldAlert, ArrowUpRight } from "lucide-react";

const CONFIG = [
  { key: "totalInvestments", label: "Total Investments", icon: Wallet, format: formatINR, tone: "brand" },
  { key: "activeDeals", label: "Active Deals", icon: Briefcase, format: (v) => v, tone: "gold" },
  { key: "avgRoi", label: "ROI Overview (avg)", icon: TrendingUp, format: (v) => formatPercent(v), tone: "emerald" },
];

/** Tiny inline sparkline — no chart-library overhead for a 40px trend line. */
function Sparkline({ points, stroke, id }) {
  if (!points?.length) return null;
  const w = 96;
  const h = 28;
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const step = w / (points.length - 1 || 1);
  const coords = vals.map((v, i) => [i * step, h - ((v - min) / range) * h]);
  const path = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const areaPath = `${path} L${w},${h} L0,${h} Z`;
  const gradId = `spark-${id}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity={0.35} />
          <stop offset="100%" stopColor={stroke} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} stroke="none" />
      <path d={path} fill="none" stroke={stroke} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={coords[coords.length - 1][0]} cy={coords[coords.length - 1][1]} r={2.5} fill={stroke} />
    </svg>
  );
}

function TrendChip({ pct }) {
  if (pct == null) return null;
  const up = pct >= 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
        up
          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
          : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
      }`}
    >
      <ArrowUpRight size={11} className={up ? "" : "rotate-90"} />
      {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

export default function SummaryCards({ summary, loading }) {
  if (loading || !summary) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardBody>
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-3 h-8 w-32" />
              <Skeleton className="mt-3 h-7 w-full" />
            </CardBody>
          </Card>
        ))}
      </div>
    );
  }

  const topRisk = [...summary.riskDistribution].sort((a, b) => b.value - a.value)[0];
  const growth = summary.investmentGrowth || [];
  const growthPct =
    growth.length > 1 && growth[0].value
      ? ((growth[growth.length - 1].value - growth[0].value) / growth[0].value) * 100
      : null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CONFIG.map(({ key, label, icon: Icon, format, tone }, i) => (
        <TiltCard key={key} tiltMax={6} glow={tone} className="animate-pop-in group/card" style={{ animationDelay: `${i * 60}ms` }}>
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
                <p className="mt-1.5 truncate text-[28px] font-bold leading-none tracking-tight text-slate-900 dark:text-white">
                  {format(summary[key])}
                </p>
              </div>
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white transition-transform duration-300 group-hover/card:scale-110 group-hover/card:rotate-3 ${ICON_STYLES[tone]}`}
              >
                <Icon size={19} />
              </div>
            </div>
            <div className="mt-3 flex items-end justify-between">
              {key === "totalInvestments" && <TrendChip pct={growthPct} />}
              {key === "activeDeals" && (
                <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  {summary.openDeals ?? "—"} open · {summary.closingSoon ?? "—"} closing soon
                </span>
              )}
              {key === "avgRoi" && (
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  range {summary.minRoi ?? "—"}% – {summary.maxRoi ?? "—"}%
                </span>
              )}
              {key === "totalInvestments" && growth.length > 0 && (
                <Sparkline points={growth} stroke={SPARK_STROKE[tone]} id={`summary-${key}`} />
              )}
            </div>
          </CardBody>
        </TiltCard>
      ))}
      <TiltCard tiltMax={6} glow="rose" className="animate-pop-in group/card" style={{ animationDelay: "180ms" }}>
        <CardBody className="relative overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-300 via-rose-400 to-rose-500" />
          <ShieldAlert
            size={72}
            strokeWidth={1}
            className="pointer-events-none absolute -right-3 -top-3 rotate-12 text-slate-900/[0.03] transition-transform duration-500 group-hover/card:rotate-6 group-hover/card:scale-110 dark:text-white/[0.04]"
          />
          <div className="flex items-start justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Risk Distribution
              </p>
              <p className="mt-1.5 truncate text-[28px] font-bold leading-none tracking-tight text-slate-900 dark:text-white">
                {topRisk?.name}
              </p>
            </div>
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white transition-transform duration-300 group-hover/card:scale-110 group-hover/card:rotate-3 ${ICON_STYLES.rose}`}
            >
              <ShieldAlert size={19} />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {summary.riskDistribution.map((r) => (
              <span
                key={r.name}
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  r.name === "Low"
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                    : r.name === "Medium"
                    ? "bg-gold-50 text-gold-700 dark:bg-gold-400/10 dark:text-gold-300"
                    : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
                }`}
              >
                {r.name} · {r.value}
              </span>
            ))}
          </div>
        </CardBody>
      </TiltCard>
    </div>
  );
}
