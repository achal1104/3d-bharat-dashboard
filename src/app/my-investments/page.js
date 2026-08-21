"use client";
import { useEffect, useMemo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { fetchAllDeals } from "@/store/slices/dealsSlice";
import { fetchInvestors, setActiveInvestor } from "@/store/slices/investorsSlice";
import { rankDeals } from "@/utils/recommendation";
import DealCard from "@/components/deals/DealCard";
import { Card, CardBody } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Heart, Sparkles } from "lucide-react";

export default function MyInvestmentsPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [view, setView] = useState("recommended");

  const switchView = useCallback((key) => {
    if (key === view) return;
    setView(key);
  }, [view]);

  const { allDeals: deals, allDealsStatus: dealsStatus } = useSelector((s) => s.deals);
  const { list: investors, activeInvestorId, status: investorsStatus } = useSelector((s) => s.investors);
  const savedIds = useSelector((s) => s.interests.dealIds);

  useEffect(() => {
    dispatch(fetchAllDeals());
    dispatch(fetchInvestors());
  }, [dispatch]);

  const activeInvestor = investors.find((i) => i.id === activeInvestorId);

  const ranked = useMemo(() => {
    if (!activeInvestor || !deals.length) return [];
    return rankDeals(deals, activeInvestor).slice(0, 12);
  }, [deals, activeInvestor]);

  const savedDeals = deals.filter((d) => savedIds.includes(d.id));
  const loading = dealsStatus === "loading" || investorsStatus === "loading";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-100">My Investments</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Personalized deal recommendations and your saved interests.
        </p>
      </div>

      <Card>
        <CardBody className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Viewing as investor profile:</span>
          <select
            value={activeInvestorId || ""}
            onChange={(e) => dispatch(setActiveInvestor(e.target.value))}
            className="rounded-lg border border-slate-200 bg-transparent px-2 py-1.5 text-sm outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900"
          >
            {investors.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.name} · {inv.riskAppetite} risk · {inv.type}
              </option>
            ))}
          </select>
        </CardBody>
      </Card>

      <div className="sticky top-[57px] z-20 -mx-4 overflow-x-auto border-b border-slate-200 bg-surface-light px-4 dark:border-slate-800 dark:bg-surface-dark sm:-mx-6 sm:px-6">
        <div className="flex gap-1">
          <TabButton icon={Sparkles} label="Recommended" active={view === "recommended"} onClick={() => switchView("recommended")} />
          <TabButton icon={Heart} label={`Saved (${savedDeals.length})`} active={view === "saved"} onClick={() => switchView("saved")} />
        </div>
      </div>

      <div
        key={view}
        style={{ animation: "tabFadeIn 120ms ease both" }}
      >
        {view === "recommended" && (
          <>
            {activeInvestor && (
              <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
                Scored on risk match, industry fit, budget compatibility, and ROI attractiveness for{" "}
                <span className="font-medium text-slate-700 dark:text-slate-300">{activeInvestor.name}</span>.
              </p>
            )}
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-56 w-full" />
                ))}
              </div>
            ) : ranked.length ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {ranked.map(({ deal, match }) => (
                  <DealCard key={deal.id} deal={deal} matchScore={match.score} matchBreakdown={match.breakdown} />
                ))}
              </div>
            ) : (
              <EmptyState
                text="No recommendations yet."
                sub="Select an investor profile above to see personalised deal matches."
                cta={{ label: "Browse All Deals", onClick: () => router.push("/deals") }}
              />
            )}
          </>
        )}

        {view === "saved" &&
          (savedDeals.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {savedDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>
          ) : (
            <EmptyState
              text="No saved deals yet."
              sub="Tap the heart on any deal to save it here."
              cta={{ label: "Browse Deals", onClick: () => router.push("/deals") }}
            />
          ))}
      </div>
    </div>
  );
}

function TabButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      role="tab"
      aria-selected={active}
      className={`flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
        active ? "border-brand-600 text-brand-600" : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
      }`}
    >
      <Icon size={14} /> {label}
    </button>
  );
}

function EmptyState({ text, sub, cta }) {
  return (
    <Card>
      <CardBody className="flex flex-col items-center gap-3 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/[0.05]">
          <Heart size={22} className="text-slate-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{text}</p>
          {sub && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
        </div>
        {cta && (
          <button
            onClick={cta.onClick}
            className="mt-1 rounded-lg bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            {cta.label}
          </button>
        )}
      </CardBody>
    </Card>
  );
}
