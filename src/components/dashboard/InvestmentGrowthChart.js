"use client";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatINR } from "@/utils/format";
import { LineChart as LineChartIcon } from "lucide-react";

export default function InvestmentGrowthChart({ data, loading }) {
  const first = data?.[0]?.value;
  const last = data?.[data?.length - 1]?.value;
  const chartLabel =
    first != null && last != null
      ? `Line chart: average deal value grew from ${formatINR(first)} to ${formatINR(last)} over ${data.length} months.`
      : "Line chart: average deal value by month.";

  return (
    <Card>
      <CardHeader icon={LineChartIcon} tone="brand" title="Investment Growth Over Time" subtitle="Average deal value by month" />
      <CardBody>
        {loading ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <div role="img" aria-label={chartLabel}>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6c5ce8" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#6c5ce8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="growthStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6c5ce8" />
                    <stop offset="100%" stopColor="#dc9a24" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700/50" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
                <YAxis
                  tickFormatter={(v) => formatINR(v)}
                  tick={{ fontSize: 11 }}
                  width={70}
                  stroke="currentColor"
                  className="text-slate-400"
                />
                <Tooltip
                  formatter={(v) => formatINR(v)}
                  contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid rgba(108,92,232,0.15)", boxShadow: "0 12px 32px -8px rgba(29,23,78,0.25)" }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="url(#growthStroke)"
                  strokeWidth={2.5}
                  fill="url(#growthFill)"
                  dot={false}
                  animationDuration={700}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
