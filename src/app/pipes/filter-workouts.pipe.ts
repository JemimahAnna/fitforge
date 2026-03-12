import { Pipe, PipeTransform } from '@angular/core';
import { WorkoutPlan, FitnessCategory, DifficultyLevel } from '../models';

@Pipe({
  name: 'filterWorkouts',
  standalone: true,
  pure: true
})
export class FilterWorkoutsPipe implements PipeTransform {
  transform(
    workouts: WorkoutPlan[],
    category?: FitnessCategory | string | null,
    difficulty?: DifficultyLevel | string | null,
    searchTerm?: string | null
  ): WorkoutPlan[] {
    if (!workouts) return [];
    let result = [...workouts];

    if (category && category !== 'ALL') {
      result = result.filter(w => w.category === category);
    }

    if (difficulty && difficulty !== 'ALL') {
      result = result.filter(w => w.difficulty === difficulty);
    }

    if (searchTerm?.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter(w =>
        w.title.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.exercises.some(e => e.name.toLowerCase().includes(q))
      );
    }

    return result;
  }
}
