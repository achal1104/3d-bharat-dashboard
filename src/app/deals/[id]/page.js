"use client";
import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ArrowLeft, Heart, Building2, TrendingUp, ShieldAlert, FileText } from "lucide-react";
import { fetchDealById } from "@/store/slices/dealsSlice";
import { toggleInterest } from "@/store/slices/interestsSlice";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatINR, formatPercent, formatDate } from "@/utils/format";

const TABS = [
  { key: "overview", label: "Overview", icon: Building2 },
  { key: "financials", label: "Financials", icon: TrendingUp },
  { key: "risk", label: "Risk Analysis", icon: ShieldAlert },
];

export default function DealDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const [tab, setTab] = useState("overview");
  const [openAccordion, setOpenAccordion] = useState("factors");

  const switchTab = useCallback((key) => {
    if (key === tab) return;
    setTab(key);
  }, [tab]);

  const deal = useSelector((s) => s.deals.byId[id]);
  const dealStatus = useSelector((s) => s.deals.dealStatus[id]);
  const interested = useSelector((s) => s.interests.dealIds.includes(id));

  useEffect(() => {
    dispatch(fetchDealById(id));
  }, [dispatch, id]);

  if (dealStatus === "failed") {
    return (
      <div className="space-y-4">
        <button
          onClick={() => router.push("/deals")}
          className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
        >
          <ArrowLeft size={14} /> Back to Deal Explorer
        </button>
        <Card>
          <CardBody className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-500/10">
              <ShieldAlert size={22} className="text-rose-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Deal not found</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">This deal may have been removed or the link is invalid.</p>
            </div>
            <button
              onClick={() => router.push("/deals")}
              className="mt-1 rounded-lg bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
            >
              Browse Deals
            </button>
          </CardBody>
        </Card>
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => router.push("/deals")}
          className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
        >
          <ArrowLeft size={14} /> Back to Deal Explorer
        </button>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.push("/deals")}
        className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
      >
        <ArrowLeft size={14} /> Back to Deal Explorer
      </button>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{deal.companyName}</h1>
            <Badge tone={deal.status}>{deal.status}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {deal.industry} · {deal.stage} · {deal.city} · Founded {deal.foundedYear}
          </p>
        </div>
        <button
          onClick={() => dispatch(toggleInterest(deal.id))}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Heart size={14} fill={interested ? "#f43f5e" : "none"} className={interested ? "text-rose-500" : ""} />
          {interested ? "Interested" : "Show Interest"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="ROI" value={formatPercent(deal.roi)} tone="text-emerald-600 dark:text-emerald-400" />
        <Stat label="Risk" value={deal.riskLevel} />
        <Stat label="Investment Ask" value={formatINR(deal.investmentAsk)} />
        <Stat label="Min Ticket" value={formatINR(deal.minTicket)} />
      </div>

      {/* Tabs — sticky so they stay accessible while scrolling */}
      <div className="sticky top-[57px] z-20 -mx-4 overflow-x-auto border-b border-slate-200 bg-surface-light px-4 dark:border-slate-800 dark:bg-surface-dark sm:-mx-6 sm:px-6">
        <div className="relative flex gap-1">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => switchTab(key)}
              aria-selected={tab === key}
              role="tab"
              className={`flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                tab === key
                  ? "border-brand-600 text-brand-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div
        key={tab}
        style={{ animation: "tabFadeIn 120ms ease both" }}
      >
        {tab === "overview" && (
          <Card>
            <CardBody className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">{deal.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                <Info label="Employees" value={deal.employeeCount} />
                <Info label="Raised" value={`${deal.raisedPct}%`} />
                <Info label="Listed On" value={formatDate(deal.createdAt)} />
                <Info label="Deal ID" value={deal.id} />
              </div>
            </CardBody>
          </Card>
        )}

        {tab === "financials" && (
          <div className="space-y-4">
            <Card>
              <CardHeader title="ROI Projection" subtitle="Simulated 12-month growth trajectory" />
              <CardBody>
                <div
                  role="img"
                  aria-label={`Area chart: 12-month growth for ${deal.companyName}, ${formatINR(deal.growthHistory[0]?.value)} to ${formatINR(deal.growthHistory[deal.growthHistory.length - 1]?.value)}.`}
                >
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={deal.growthHistory}>
                      <defs>
                        <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} tickFormatter={(m) => `M${m}`} />
                      <YAxis tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 11 }} width={70} />
                      <Tooltip formatter={(v) => formatINR(v)} labelFormatter={(m) => `Month ${m}`} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                      <Area type="monotone" dataKey="value" stroke="#6366f1" fill="url(#roiGradient)" strokeWidth={2} animationDuration={500} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Financial Metrics" />
              <CardBody className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Info label="Revenue" value={formatINR(deal.financials.revenue)} />
                <Info label="EBITDA Margin" value={formatPercent(deal.financials.ebitdaMargin)} />
                <Info label="Monthly Burn Rate" value={formatINR(deal.financials.burnRate)} />
                <Info label="Valuation" value={formatINR(deal.financials.valuation)} />
              </CardBody>
            </Card>
          </div>
        )}

        {tab === "risk" && (
          <Card>
            <CardBody className="space-y-3">
              <Accordion
                title="Identified Risk Factors"
                icon={ShieldAlert}
                open={openAccordion === "factors"}
                onToggle={() => setOpenAccordion(openAccordion === "factors" ? null : "factors")}
              >
                {deal.riskFactors.length ? (
                  <ul className="list-inside list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">
                    {deal.riskFactors.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">No major risk factors flagged for this deal.</p>
                )}
              </Accordion>

              <Accordion
                title="Risk Rating Explanation"
                icon={FileText}
                open={openAccordion === "explanation"}
                onToggle={() => setOpenAccordion(openAccordion === "explanation" ? null : "explanation")}
              >
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  This deal is rated <strong>{deal.riskLevel}</strong> risk based on industry volatility, burn
                  rate relative to revenue, and stage ({deal.stage}). ROI of {formatPercent(deal.roi)} reflects
                  this risk profile.
                </p>
              </Accordion>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, tone }) {
  return (
    <div className="rounded-xl2 border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className={`mt-0.5 text-sm font-semibold ${tone || "text-slate-800 dark:text-slate-100"}`}>{value}</p>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="font-medium text-slate-700 dark:text-slate-200">{value}</p>
    </div>
  );
}

function Accordion({ title, icon: Icon, open, onToggle, children }) {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        <span className="flex items-center gap-2">
          <Icon size={14} /> {title}
        </span>
        <span
          className="text-slate-400 transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 200ms ease",
        }}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-100 px-4 py-3 dark:border-slate-800">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
