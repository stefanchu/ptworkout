"use client";

interface Item {
  name: string;
  count: number;
}

export default function TopExercises({ data }: { data: Item[] }) {
  const max = data[0]?.count || 1;
  return (
    <div style={{
      background: "rgba(18,18,42,0.8)",
      border: "1px solid rgba(240,180,41,0.15)",
      borderRadius: 12,
      padding: 24,
    }}>
      <h3 style={{ color: "#f0b429", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
        Most Trained Exercises
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {data.map((item, i) => (
          <div key={item.name}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 13, color: "#e2e8f0" }}>{item.name}</span>
              <span style={{ fontSize: 13, color: "#f0b429", fontWeight: 600 }}>{item.count}×</span>
            </div>
            <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
              <div style={{
                height: "100%",
                borderRadius: 3,
                width: `${(item.count / max) * 100}%`,
                background: i === 0
                  ? "linear-gradient(to right, #f6d365, #f0b429)"
                  : i < 3
                  ? "linear-gradient(to right, #f0b429, #f97316)"
                  : "linear-gradient(to right, #f97316, #ef4444)",
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
