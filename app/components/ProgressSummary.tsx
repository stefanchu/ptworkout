"use client";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

type LiftSummary = {
  label: string;
  monthlyMax: { month: string; max: number }[];
  change: number | null;
  pct: number | null;
};

function Sparkline({ data, color }: { data: { month: string; max: number }[]; color: string }) {
  return (
    <ResponsiveContainer width="100%" height={44}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
        <Line
          type="monotone"
          dataKey="max"
          stroke={color}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
        <Tooltip
          contentStyle={{ background: "#1a1a2e", border: "1px solid #f0b42940", borderRadius: 6, fontSize: 11 }}
          labelStyle={{ color: "#64748b" }}
          formatter={(v) => [`${v} kg`, ""]}
          labelFormatter={(label) => label}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default function ProgressSummary({ data }: { data: LiftSummary[] }) {
  const COLORS = ["#f0b429", "#f97316", "#34d399", "#818cf8"];

  return (
    <div style={{
      background: "rgba(18,18,42,0.9)",
      border: "1px solid rgba(240,180,41,0.25)",
      borderRadius: 16,
      padding: "24px 28px",
      marginBottom: 28,
    }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{
          fontSize: 16,
          fontWeight: 700,
          background: "linear-gradient(to right, #f6d365, #f0b429, #f97316)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: 4,
        }}>
          Key Lift Progress
        </h2>
        <p style={{ color: "#475569", fontSize: 12 }}>
          Max weight per month · Month 1 → now
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
      }}>
        {data.map((lift, i) => {
          if (lift.monthlyMax.length === 0) return null;
          const color = COLORS[i % COLORS.length];
          const first = lift.monthlyMax[0].max;
          const last = lift.monthlyMax[lift.monthlyMax.length - 1].max;
          const up = (lift.change ?? 0) >= 0;

          return (
            <div key={lift.label} style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${color}22`,
              borderRadius: 12,
              padding: "16px 16px 10px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {lift.label}
                </span>
                <span style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: up ? "#34d399" : "#f87171",
                  background: up ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                  borderRadius: 6,
                  padding: "2px 7px",
                }}>
                  {up ? "▲" : "▼"} {Math.abs(lift.pct ?? 0)}%
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 26, fontWeight: 800, color }}>
                  {last} kg
                </span>
                <span style={{ fontSize: 12, color: "#475569" }}>
                  from {first} kg
                </span>
              </div>

              <div style={{ fontSize: 11, color: up ? "#34d399" : "#f87171", marginBottom: 6 }}>
                {up ? "+" : ""}{lift.change} kg over {lift.monthlyMax.length} months
              </div>

              <Sparkline data={lift.monthlyMax} color={color} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
