import { FitnessCategory, DifficultyLevel, FitnessGoal } from './enums';

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  fitnessGoal: FitnessGoal;
  avatarUrl: string;
  createdAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  restSeconds: number;
  videoUrl: string;
  muscleGroup: string;
  instructions: string;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  category: FitnessCategory;
  difficulty: DifficultyLevel;
  duration: number; // minutes
  description: string;
  exercises: Exercise[];
  imageUrl?: string;
}

export interface ProgressLog {
  id: string;
  userId: string;
  workoutId: string;
  workoutTitle: string;
  date: string;
  durationMinutes: number;
  caloriesBurned: number;
  notes: string;
  completedExercises: string[];
}

export interface WeeklyStat {
  week: string;
  totalWorkouts: number;
  totalCalories: number;
  totalMinutes: number;
}

export class AppUser implements User {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  fitnessGoal: FitnessGoal;
  avatarUrl: string;
  createdAt: string;

  constructor(user: User) {
    this.id = user.id;
    this.name = user.name;
    this.email = user.email;
    this.age = user.age;
    this.weight = user.weight;
    this.height = user.height;
    this.fitnessGoal = user.fitnessGoal;
    this.avatarUrl = user.avatarUrl;
    this.createdAt = user.createdAt;
  }

  getBMI(): number {
    const heightM = this.height / 100;
    return parseFloat((this.weight / (heightM * heightM)).toFixed(1));
  }

  getBMICategory(): string {
    const bmi = this.getBMI();
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  }

  getGoalLabel(): string {
    const labels: Record<FitnessGoal, string> = {
      [FitnessGoal.WEIGHT_LOSS]: '🔥 Weight Loss',
      [FitnessGoal.MUSCLE_GAIN]: '💪 Muscle Gain',
      [FitnessGoal.ENDURANCE]: '🏃 Endurance',
      [FitnessGoal.FLEXIBILITY]: '🧘 Flexibility',
      [FitnessGoal.GENERAL_FITNESS]: '⚡ General Fitness'
    };
    return labels[this.fitnessGoal] ?? 'General Fitness';
  }
}
