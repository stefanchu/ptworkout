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
  date: string;
  volume: number;
  exercises: number;
}

function formatDate(d: string) {
  const [, m, day] = d.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[parseInt(m)-1]} ${parseInt(day)}`;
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
      <p style={{ color: "#f0b429", fontWeight: 600, marginBottom: 4 }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color, margin: 0 }}>
          {p.name}: <strong>{p.value.toLocaleString()}{p.dataKey === "volume" ? " kg·reps" : ""}</strong>
        </p>
      ))}
    </div>
  );
};

export default function VolumeChart({ data }: { data: DataPoint[] }) {
  const formatted = data.map((d) => ({ ...d, date: formatDate(d.date) }));
  return (
    <div style={{
      background: "rgba(18,18,42,0.8)",
      border: "1px solid rgba(240,180,41,0.15)",
      borderRadius: 12,
      padding: 24,
    }}>
      <h3 style={{ color: "#f0b429", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
        Total Volume Per Session
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={formatted} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval={Math.floor(data.length / 8)}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="volume" name="Volume" fill="url(#volGrad)" radius={[3, 3, 0, 0]} />
          <defs>
            <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#f0b429" stopOpacity={0.6} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
