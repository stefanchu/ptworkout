import {
  getExerciseProgression,
  getMonthlyFrequency,
  getWorkoutVolumes,
  getTopExercises,
  getSummaryStats,
  getKeyLiftSummary,
} from "./data";
import LiftChart from "./components/LiftChart";
import VolumeChart from "./components/VolumeChart";
import FrequencyChart from "./components/FrequencyChart";
import TopExercises from "./components/TopExercises";
import ProgressSummary from "./components/ProgressSummary";

export default function Home() {
  const stats = getSummaryStats();
  const liftSummary = getKeyLiftSummary();
  const benchData = getExerciseProgression("Barbell Bench Press");
  const squatData = getExerciseProgression("Barbell Squat");
  const latData = [
    ...getExerciseProgression("Close-Grip Lat Pulldown"),
    ...getExerciseProgression("NG Lat Pulldown"),
    ...getExerciseProgression("Lat Pulldown"),
  ].sort((a, b) => a.date.localeCompare(b.date));
  const volumeData = getWorkoutVolumes();
  const freqData = getMonthlyFrequency();
  const topExercises = getTopExercises(8);

  const statItems = [
    { label: "Total Sessions", value: stats.totalWorkouts, unit: "" },
    { label: "Total Sets", value: stats.totalExerciseSets.toLocaleString(), unit: "" },
    { label: "Total Volume", value: Math.round(stats.totalVolume / 1000) + "k", unit: "kg·reps" },
    { label: "Duration", value: "9", unit: "months" },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px", maxWidth: 1200, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <h1 style={{
          fontSize: 32,
          fontWeight: 800,
          background: "linear-gradient(to right, #f6d365, #f0b429, #f97316)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: 8,
        }}>
          Stefan&apos;s Workout Progress
        </h1>
        <p style={{ color: "#64748b", fontSize: 14 }}>
          {stats.dateFirst} → {stats.dateLast} · Jun 2025 – Mar 2026
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 16,
        marginBottom: 32,
      }}>
        {statItems.map((s) => (
          <div key={s.label} style={{
            background: "rgba(18,18,42,0.8)",
            border: "1px solid rgba(240,180,41,0.2)",
            borderRadius: 12,
            padding: "20px 16px",
            textAlign: "center",
          }}>
            <div style={{
              fontSize: 28,
              fontWeight: 800,
              background: "linear-gradient(to right, #f6d365, #f0b429)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              {s.value}
            </div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {s.label}
              {s.unit && <span style={{ color: "#475569" }}> ({s.unit})</span>}
            </div>
          </div>
        ))}
      </div>

      <ProgressSummary data={liftSummary} />

      {/* Main Lift Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 20, marginBottom: 20 }}>
        <LiftChart data={benchData} title="Bench Press — Max Weight per Session" color="#f0b429" />
        <LiftChart data={squatData} title="Barbell Squat — Max Weight per Session" color="#f97316" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 20, marginBottom: 20 }}>
        <LiftChart data={latData} title="Lat Pulldown — Max Weight per Session" color="#34d399" />
        <VolumeChart data={volumeData} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 20, marginBottom: 40 }}>
        <FrequencyChart data={freqData} />
        <TopExercises data={topExercises} />
      </div>

      <p style={{ color: "#334155", fontSize: 12, textAlign: "center" }}>
        Data sourced from Stefan&apos;s Workout Program · Months 1–9
      </p>
    </div>
  );
}
