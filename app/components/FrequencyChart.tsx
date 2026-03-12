"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  month: string;
  workouts: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(18,18,42,0.95)",
      border: "1px solid rgba(240,180,41,0.3)",
      borderRadius: 8,
      padding: "10px 14px",
      fontSize: 13,
    }}>
      <p style={{ color: "#f0b429", fontWeight: 600 }}>{label}</p>
      <p style={{ color: "#a78bfa", margin: 0 }}>Sessions: <strong>{payload[0].value}</strong></p>
    </div>
  );
};

export default function FrequencyChart({ data }: { data: DataPoint[] }) {
  return (
    <div style={{
      background: "rgba(18,18,42,0.8)",
      border: "1px solid rgba(240,180,41,0.15)",
      borderRadius: 12,
      padding: 24,
    }}>
      <h3 style={{ color: "#f0b429", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
        Workout Frequency by Month
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="workouts" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
