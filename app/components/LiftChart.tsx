"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface DataPoint {
  date: string;
  maxWeight: number;
  volume: number;
  reps: number;
}

interface Props {
  data: DataPoint[];
  title: string;
  color?: string;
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
          {p.name}: <strong>{p.value}{p.dataKey === "maxWeight" ? " kg" : p.dataKey === "volume" ? " kg·reps" : ""}</strong>
        </p>
      ))}
    </div>
  );
};

export default function LiftChart({ data, title, color = "#f0b429" }: Props) {
  const formatted = data.map((d) => ({ ...d, date: formatDate(d.date) }));

  return (
    <div style={{
      background: "rgba(18,18,42,0.8)",
      border: "1px solid rgba(240,180,41,0.15)",
      borderRadius: 12,
      padding: 24,
    }}>
      <h3 style={{ color: "#f0b429", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={formatted} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval={Math.floor(data.length / 6)}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            unit=" kg"
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="maxWeight"
            name="Max Weight"
            stroke={color}
            strokeWidth={2.5}
            dot={{ fill: color, r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
