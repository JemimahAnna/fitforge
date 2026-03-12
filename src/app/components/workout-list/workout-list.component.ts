import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, NgFor, NgIf, NgClass } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged, switchMap, startWith, combineLatest } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WorkoutService } from '../../services/workout.service';
import { ProgressService } from '../../services/progress.service';
import { UserService } from '../../services/user.service';
import { WorkoutPlan, FitnessCategory, DifficultyLevel } from '../../models';
import { FilterWorkoutsPipe } from '../../pipes/filter-workouts.pipe';
import { DurationFormatPipe } from '../../pipes/duration-format.pipe';
import { HighlightCompletedDirective } from '../../directives/highlight-completed.directive';
import { TooltipDirective } from '../../directives/tooltip.directive';

@Component({
  selector: 'app-workout-list',
  standalone: true,
  imports: [
    RouterLink, CommonModule, NgFor, NgIf, NgClass, ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatChipsModule,
    MatProgressSpinnerModule, MatButtonToggleModule, MatSelectModule,
    MatFormFieldModule, MatInputModule,
    FilterWorkoutsPipe, DurationFormatPipe,
    HighlightCompletedDirective, TooltipDirective
  ],
  templateUrl: './workout-list.component.html',
  styleUrls: ['./workout-list.component.scss']
})
export class WorkoutListComponent implements OnInit {
  private workoutService = inject(WorkoutService);
  private progressService = inject(ProgressService);
  private userService = inject(UserService);
  private destroyRef = inject(DestroyRef);

  workouts: WorkoutPlan[] = [];
  completedWorkoutIds = new Set<string>();
  loading = true;

  categoryControl = new FormControl<string>('ALL');
  difficultyControl = new FormControl<string>('ALL');
  searchControl = new FormControl<string>('');

  selectedCategory = 'ALL';
  selectedDifficulty = 'ALL';
  searchTerm = '';

  categories = [
    { value: 'ALL', label: 'All' },
    { value: FitnessCategory.CARDIO, label: 'Cardio' },
    { value: FitnessCategory.STRENGTH, label: 'Strength' },
    { value: FitnessCategory.YOGA, label: 'Yoga' },
    { value: FitnessCategory.HIIT, label: 'HIIT' },
    { value: FitnessCategory.FLEXIBILITY, label: 'Flexibility' }
  ];

  difficulties = [
    { value: 'ALL', label: 'All Levels' },
    { value: DifficultyLevel.BEGINNER, label: 'Beginner' },
    { value: DifficultyLevel.INTERMEDIATE, label: 'Intermediate' },
    { value: DifficultyLevel.ADVANCED, label: 'Advanced' }
  ];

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
    this.workoutService.getWorkouts()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: workouts => {
          this.workouts = workouts;
          this.loading = false;
        },
        error: () => { this.loading = false; }
      });

    this.userService.getCurrentUser()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(user => {
        if (user) {
          this.progressService.getLogs(user.id)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(logs => {
              this.completedWorkoutIds = new Set(logs.map(l => l.workoutId));
            });
        }
      });

    this.categoryControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(val => this.selectedCategory = val ?? 'ALL');

    this.difficultyControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(val => this.selectedDifficulty = val ?? 'ALL');

    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(val => this.searchTerm = val ?? '');
  }

  getCategoryColor(category: string): string {
    return this.categoryColors[category] ?? '#888';
  }

  getDifficultyColor(difficulty: string): string {
    return this.difficultyColors[difficulty] ?? '#888';
  }

  isCompleted(workoutId: string): boolean {
    return this.completedWorkoutIds.has(workoutId);
  }

  getDifficultyTooltip(difficulty: string): string {
    const tips: Record<string, string> = {
      BEGINNER: 'Suitable for beginners — low intensity',
      INTERMEDIATE: 'Moderate challenge — some experience needed',
      ADVANCED: 'High intensity — experienced athletes only'
    };
    return tips[difficulty] ?? difficulty;
  }

  trackById(_: number, workout: WorkoutPlan): string {
    return workout.id;
  }
}
