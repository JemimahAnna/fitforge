import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { WorkoutPlan, FitnessCategory, DifficultyLevel } from '../models';

@Injectable({ providedIn: 'root' })
export class WorkoutService {
  private http = inject(HttpClient);
  private dataUrl = 'assets/data/workouts.json';

  getWorkouts(): Observable<WorkoutPlan[]> {
    return this.http.get<WorkoutPlan[]>(this.dataUrl);
  }

  getWorkoutById(id: string): Observable<WorkoutPlan> {
    return this.getWorkouts().pipe(
      map(workouts => {
        const workout = workouts.find(w => w.id === id);
        if (!workout) throw new Error(`Workout ${id} not found`);
        return workout;
      })
    );
  }

  filterByCategory(category: FitnessCategory): Observable<WorkoutPlan[]> {
    return this.getWorkouts().pipe(
      map(workouts => workouts.filter(w => w.category === category))
    );
  }

  filterByDifficulty(level: DifficultyLevel): Observable<WorkoutPlan[]> {
    return this.getWorkouts().pipe(
      map(workouts => workouts.filter(w => w.difficulty === level))
    );
  }

  searchWorkouts(query: string): Observable<WorkoutPlan[]> {
    const q = query.toLowerCase().trim();
    return this.getWorkouts().pipe(
      map(workouts =>
        workouts.filter(w =>
          w.title.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q)
        )
      )
    );
  }
}
