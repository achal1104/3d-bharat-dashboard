"use client";
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, CartesianGrid, Cell } from "recharts";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Target } from "lucide-react";

const RISK_TO_NUM = { Low: 1, Medium: 2, High: 3 };
const COLORS = { Low: "#10b981", Medium: "#dc9a24", High: "#f43f5e" };

export default function RiskVsRoiChart({ deals, loading }) {
  const data = (deals || []).map((d) => ({
    x: RISK_TO_NUM[d.riskLevel],
    y: d.roi,
    z: d.investmentAsk,
    name: d.companyName,
    risk: d.riskLevel,
  }));

  const chartLabel = data.length
    ? `Scatter plot: ROI versus risk level for ${data.length} deals, bubble size shows investment ask. Points cluster by risk category (low, medium, high) with ROI on the vertical axis.`
    : "Scatter plot: ROI versus risk level.";

  return (
    <Card>
      <CardHeader icon={Target} tone="emerald" title="Risk vs ROI" subtitle="Bubble size = investment ask" />
      <CardBody>
        {loading ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <div role="img" aria-label={chartLabel}>
            <ResponsiveContainer width="100%" height={260}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[0.5, 3.5]}
                  ticks={[1, 2, 3]}
                  tickFormatter={(v) => ({ 1: "Low", 2: "Medium", 3: "High" }[v])}
                  tick={{ fontSize: 11 }}
                />
                <YAxis type="number" dataKey="y" name="ROI" unit="%" tick={{ fontSize: 11 }} />
                <ZAxis type="number" dataKey="z" range={[40, 300]} />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{
                    borderRadius: 12,
                    fontSize: 12,
                    border: "1px solid rgba(108,92,232,0.15)",
                    boxShadow: "0 12px 32px -8px rgba(29,23,78,0.25)",
                  }}
                  formatter={(value, name, props) => {
                    const entry = props?.payload;
                    if (name === "y") return [`${value}% ROI`, entry?.name || "ROI"];
                    return [value, entry?.name || name];
                  }}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.name || ""}
                />
                <Scatter data={data} animationDuration={600}>
                  {data.map((d, i) => (
                    <Cell key={i} fill={COLORS[d.risk]} fillOpacity={0.75} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
