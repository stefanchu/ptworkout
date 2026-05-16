import type { Workout, Exercise } from "./types";
import rawData from "./workout_data.json";

export const workouts: Workout[] = rawData as Workout[];

function maxWeight(ex: Exercise): number | null {
  const weights = ex.sets.map((s) => s.weight).filter((w): w is number => w !== null && w > 0);
  return weights.length > 0 ? Math.max(...weights) : null;
}

function totalVolume(ex: Exercise): number {
  return ex.sets.reduce((sum, s) => {
    if (s.weight && s.reps && s.weight > 0) return sum + s.weight * s.reps;
    return sum;
  }, 0);
}

// Get progression data for a specific exercise
export function getExerciseProgression(exerciseName: string) {
  const points: { date: string; maxWeight: number; volume: number; reps: number }[] = [];
  for (const workout of workouts) {
    const matches = workout.exercises.filter(
      (ex) => ex.name.toLowerCase() === exerciseName.toLowerCase()
    );
    if (matches.length === 0) continue;
    const weights = matches.flatMap((ex) =>
      ex.sets.map((s) => s.weight).filter((w): w is number => w !== null && w > 0)
    );
    const vol = matches.reduce((sum, ex) => sum + totalVolume(ex), 0);
    const reps = matches.flatMap((ex) => ex.sets.map((s) => s.reps).filter((r): r is number => r !== null));
    if (weights.length === 0) continue;
    points.push({
      date: workout.date,
      maxWeight: Math.max(...weights),
      volume: Math.round(vol),
      reps: reps.length > 0 ? Math.round(reps.reduce((a, b) => a + b, 0) / reps.length) : 0,
    });
  }
  return points;
}

// Workout frequency per month
export function getMonthlyFrequency() {
  const counts: Record<string, number> = {};
  for (const workout of workouts) {
    const month = workout.date.slice(0, 7); // "2025-06"
    counts[month] = (counts[month] || 0) + 1;
  }
  return Object.entries(counts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({
      month: formatMonth(month),
      workouts: count,
    }));
}

function formatMonth(ym: string) {
  const [year, month] = ym.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} '${year.slice(2)}`;
}

// Get per-workout total volume
export function getWorkoutVolumes() {
  return workouts.map((w) => ({
    date: w.date,
    volume: Math.round(
      w.exercises.reduce((sum, ex) => sum + totalVolume(ex), 0)
    ),
    exercises: w.exercises.length,
  }));
}

// Top exercises by frequency
export function getTopExercises(n = 8) {
  const counts: Record<string, number> = {};
  for (const workout of workouts) {
    for (const ex of workout.exercises) {
      counts[ex.name] = (counts[ex.name] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, n)
    .map(([name, count]) => ({ name, count }));
}

// Key lift progress summary
export function getKeyLiftSummary() {
  const KEY_LIFTS = [
    { label: "Bench Press", names: ["Barbell Bench Press", "Incline Smith Machine Bench Press"] },
    { label: "Squat / Legs", names: ["Barbell Squat", "FFESS", "Bulgarian Split Squats"] },
    { label: "Lat Pull", names: ["Close-Grip Lat Pulldown", "NG Lat Pulldown", "Lat Pulldown", "Wide-Grip Lat Pulldown"] },
    { label: "Row", names: ["Seated Row", "Seated Cable Row"] },
  ];

  const uniqueMonths = [...new Set(workouts.map((w) => w.month))];

  return KEY_LIFTS.map(({ label, names }) => {
    const byMonth: Record<string, number[]> = {};

    for (const workout of workouts) {
      const matches = workout.exercises.filter((ex) =>
        names.some((n) => n.toLowerCase() === ex.name.toLowerCase())
      );
      if (matches.length === 0) continue;
      const weights = matches.flatMap((ex) =>
        ex.sets.map((s) => s.weight).filter((w): w is number => w !== null && w > 0)
      );
      if (weights.length === 0) continue;
      if (!byMonth[workout.month]) byMonth[workout.month] = [];
      byMonth[workout.month].push(Math.max(...weights));
    }

    const monthlyMax = uniqueMonths
      .filter((m) => byMonth[m])
      .map((m) => ({ month: m, max: Math.max(...byMonth[m]) }));

    if (monthlyMax.length === 0) return { label, monthlyMax: [], change: null, pct: null };

    const first = monthlyMax[0].max;
    const last = monthlyMax[monthlyMax.length - 1].max;
    const change = Math.round((last - first) * 10) / 10;
    const pct = Math.round(((last - first) / first) * 100);

    return { label, monthlyMax, change, pct };
  });
}

// Summary stats
export function getSummaryStats() {
  const totalWorkouts = workouts.length;
  const dateFirst = workouts[0]?.date;
  const dateLast = workouts[workouts.length - 1]?.date;
  const totalExerciseSets = workouts.reduce(
    (sum, w) => sum + w.exercises.reduce((s, ex) => s + ex.sets.length, 0),
    0
  );
  const totalVolumeKg = Math.round(
    workouts.reduce(
      (sum, w) =>
        sum + w.exercises.reduce((s, ex) => s + totalVolume(ex), 0),
      0
    )
  );
  return { totalWorkouts, dateFirst, dateLast, totalExerciseSets, totalVolume: totalVolumeKg };
}
