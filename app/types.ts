export interface ExerciseSet {
  weight: number | null;
  reps: number | null;
}

export interface Exercise {
  category: string;
  name: string;
  sets: ExerciseSet[];
}

export interface Workout {
  date: string;
  month: string;
  exercises: Exercise[];
}
