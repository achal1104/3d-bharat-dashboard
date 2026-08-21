"use client";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { PieChart as PieChartIcon } from "lucide-react";

const COLORS = [
  "#6c5ce8", "#dc9a24", "#10b981", "#f43f5e", "#38bdf8",
  "#a78bfa", "#f0c869", "#34d399", "#818cf8", "#fb7185",
  "#22d3ee", "#c4b5fd",
];

export default function IndustryDistributionChart({ data, loading }) {
  const topSector = data?.length ? [...data].sort((a, b) => b.value - a.value)[0] : null;
  const chartLabel = topSector
    ? `Donut chart: deals grouped by sector across ${data.length} industries. ${topSector.name} has the most deals, at ${topSector.value}.`
    : "Donut chart: deals grouped by sector.";

  return (
    <Card>
      <CardHeader icon={PieChartIcon} tone="gold" title="Industry Distribution" subtitle="Deals grouped by sector" />
      <CardBody>
        {loading ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <div role="img" aria-label={chartLabel}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={2}
                  animationDuration={600}
                >
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    fontSize: 12,
                    border: "1px solid rgba(108,92,232,0.15)",
                    boxShadow: "0 12px 32px -8px rgba(29,23,78,0.25)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Custom scrollable legend — avoids Recharts Legend overflow at 320px */}
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
              {data.map((entry, i) => (
                <span key={entry.name} className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
                  <span
                    className="inline-block h-2 w-2 shrink-0 rounded-full"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  {entry.name}
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{entry.value}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
