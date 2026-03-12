import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatBadgeModule } from '@angular/material/badge';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { WorkoutService } from '../../services/workout.service';
import { WorkoutPlan } from '../../models';
import { DurationFormatPipe } from '../../pipes/duration-format.pipe';
import { LogWorkoutDialogComponent } from './log-workout-dialog.component';

@Component({
  selector: 'app-workout-detail',
  standalone: true,
  imports: [
    RouterLink, CommonModule, NgIf, NgFor,
    MatCardModule, MatButtonModule, MatIconModule, MatTabsModule,
    MatExpansionModule, MatChipsModule, MatProgressSpinnerModule,
    MatDialogModule, MatBadgeModule,
    DurationFormatPipe
  ],
  templateUrl: './workout-detail.component.html',
  styleUrls: ['./workout-detail.component.scss']
})
export class WorkoutDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private workoutService = inject(WorkoutService);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  workout: WorkoutPlan | null = null;
  loading = true;

  categoryColors: Record<string, string> = {
    CARDIO: '#ff6b6b',
    STRENGTH: '#4ecdc4',
    YOGA: '#a29bfe',
    HIIT: '#fd9644',
    FLEXIBILITY: '#26de81'
  };

  difficultyColors: Record<string, string> = {
    BEGINNER: '#26de81',
    INTERMEDIATE: '#fd9644',
    ADVANCED: '#ff4757'
  };

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id') ?? '';
        return this.workoutService.getWorkoutById(id);
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: workout => {
        this.workout = workout;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  openLogDialog(): void {
    if (!this.workout) return;
    this.dialog.open(LogWorkoutDialogComponent, {
      data: { workout: this.workout },
      maxWidth: '500px',
      width: '90vw',
      panelClass: 'dark-dialog'
    });
  }

  getCategoryColor(category: string): string {
    return this.categoryColors[category] ?? '#888';
  }

  getDifficultyColor(difficulty: string): string {
    return this.difficultyColors[difficulty] ?? '#888';
  }

  getTotalRestTime(): number {
    if (!this.workout) return 0;
    return this.workout.exercises.reduce((sum, e) => sum + e.restSeconds, 0);
  }

  getMuscleGroups(): string[] {
    if (!this.workout) return [];
    const groups = new Set<string>();
    this.workout.exercises.forEach(e =>
      e.muscleGroup.split(',').forEach(g => groups.add(g.trim()))
    );
    return Array.from(groups);
  }
}
