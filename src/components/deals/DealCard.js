"use client";
import Link from "next/link";
import { memo, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Heart, ArrowUpRight, MapPin } from "lucide-react";
import { CardBody, TiltCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatINR, formatPercent } from "@/utils/format";
import { toggleInterest } from "@/store/slices/interestsSlice";

const RISK_BAR = {
  Low: "from-emerald-300 via-emerald-400 to-emerald-500",
  Medium: "from-gold-300 via-gold-400 to-gold-500",
  High: "from-rose-300 via-rose-400 to-rose-500",
};

const RISK_GLOW = { Low: "emerald", Medium: "gold", High: "rose" };

// Memoized: the Deal Explorer / My Investments grids render up to a dozen of
// these at once. Without memo, toggling one card's heart (which changes the
// `interests` slice) or paging would re-render every sibling card even
// though their own `deal`/`matchScore` props haven't changed.
function DealCard({ deal, matchScore, matchBreakdown }) {
  const dispatch = useDispatch();
  const [showBreakdown, setShowBreakdown] = useState(false);
  const interested = useSelector((s) => s.interests.dealIds.includes(deal.id));
  const handleToggleInterest = useCallback(() => dispatch(toggleInterest(deal.id)), [dispatch, deal.id]);

  return (
    <TiltCard tiltMax={5} glow={RISK_GLOW[deal.riskLevel] || "brand"} className="group/card flex flex-col">
      <CardBody className="relative flex flex-1 flex-col gap-3 overflow-hidden">
        <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${RISK_BAR[deal.riskLevel] || RISK_BAR.Medium}`} />

        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">{deal.companyName}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              {deal.industry} · {deal.stage}
              <span className="inline-flex items-center gap-0.5 text-slate-400 dark:text-slate-500">
                <MapPin size={10} /> {deal.city}
              </span>
            </p>
          </div>
          <button
            onClick={handleToggleInterest}
            aria-label={interested ? `Remove ${deal.companyName} from saved interests` : `Save ${deal.companyName} to interests`}
            aria-pressed={interested}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-300 transition-transform duration-200 hover:scale-110 hover:text-brand-500 dark:text-slate-600"
          >
            <Heart size={18} fill={interested ? "#6c5ce8" : "none"} className={interested ? "text-brand-500" : ""} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge tone={deal.riskLevel}>{deal.riskLevel} Risk</Badge>
          <Badge tone={deal.status}>{deal.status}</Badge>
          {matchScore != null && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowBreakdown((v) => !v)}
                aria-label={`${matchScore}% recommendation match score — click for breakdown`}
                aria-expanded={showBreakdown}
                className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-2.5 py-0.5 text-xs font-semibold text-white shadow-glow-brand transition hover:from-brand-600 hover:to-brand-700"
              >
                {matchScore}% match
              </button>
              {showBreakdown && matchBreakdown && (
                <div className="absolute left-0 top-full z-30 mt-1.5 w-44 rounded-xl border border-slate-200/80 bg-white p-3 shadow-elevated dark:border-white/[0.08] dark:bg-ink-800">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Score breakdown</p>
                  {[
                    { label: "Industry", value: matchBreakdown.industry },
                    { label: "Risk", value: matchBreakdown.risk },
                    { label: "Budget", value: matchBreakdown.budget },
                    { label: "ROI", value: matchBreakdown.roi },
                  ].map(({ label, value }) => (
                    <div key={label} className="mb-1.5 last:mb-0">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-500 dark:text-slate-400">{label}</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{value}</span>
                      </div>
                      <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-1 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-slate-400 dark:text-slate-500">ROI</p>
            <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">{formatPercent(deal.roi)}</p>
          </div>
          <div>
            <p className="text-slate-400 dark:text-slate-500">Investment Ask</p>
            <p className="text-base font-bold text-slate-800 dark:text-slate-100">{formatINR(deal.investmentAsk)}</p>
          </div>
        </div>

        <div className="mt-auto pt-2">
          <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-400 dark:text-slate-500">
            <span>Raised</span>
            <span className="text-slate-600 dark:text-slate-300">{deal.raisedPct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-gold-400 transition-[width] duration-700 ease-out"
              style={{ width: `${deal.raisedPct}%` }}
            />
          </div>
        </div>

        <Link
          href={`/deals/${deal.id}`}
          aria-label={`View details for ${deal.companyName}`}
          className="group/link mt-2 inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200/80 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-white/10 dark:text-slate-200 dark:hover:border-brand-400/40 dark:hover:bg-brand-500/10 dark:hover:text-brand-300"
        >
          View Details
          <ArrowUpRight size={13} className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </Link>
      </CardBody>
    </TiltCard>
  );
}

export default memo(DealCard);
