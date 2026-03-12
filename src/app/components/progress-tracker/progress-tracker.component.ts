import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe, NgFor, NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { combineLatest } from 'rxjs';
import { ProgressService } from '../../services/progress.service';
import { UserService } from '../../services/user.service';
import { WorkoutService } from '../../services/workout.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { ProgressLog, WorkoutPlan } from '../../models';
import { DurationFormatPipe } from '../../pipes/duration-format.pipe';

@Component({
  selector: 'app-progress-tracker',
  standalone: true,
  imports: [
    CommonModule, NgFor, NgIf, DatePipe, DecimalPipe,
    ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatListModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule, MatProgressSpinnerModule,
    BaseChartDirective,
    DurationFormatPipe
  ],
  templateUrl: './progress-tracker.component.html',
  styleUrls: ['./progress-tracker.component.scss']
})
export class ProgressTrackerComponent implements OnInit {
  private progressService = inject(ProgressService);
  private userService = inject(UserService);
  private workoutService = inject(WorkoutService);
  private errorHandler = inject(ErrorHandlerService);
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);

  logs: ProgressLog[] = [];
  workouts: WorkoutPlan[] = [];
  recentLogs: ProgressLog[] = [];
  loading = true;
  saving = false;

  totalWorkouts = 0;
  totalCalories = 0;
  currentStreak = 0;
  avgDuration = 0;

  logForm!: FormGroup;

  // Calories Line Chart
  caloriesChartData: ChartData<'line'> = {
    labels: [],
    datasets: [{
      label: 'Calories Burned',
      data: [],
      borderColor: '#e8ff47',
      backgroundColor: 'rgba(232, 255, 71, 0.08)',
      pointBackgroundColor: '#e8ff47',
      pointRadius: 4,
      fill: true,
      tension: 0.4
    }]
  };

  caloriesChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(13, 13, 26, 0.95)',
        titleColor: '#e8ff47',
        bodyColor: 'rgba(255,255,255,0.8)',
        borderColor: 'rgba(232,255,71,0.3)',
        borderWidth: 1,
        padding: 12,
        titleFont: { family: 'JetBrains Mono', size: 11 },
        bodyFont: { family: 'DM Sans', size: 13 }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: 'rgba(255,255,255,0.35)', font: { family: 'DM Sans', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: 'rgba(255,255,255,0.35)', font: { family: 'DM Sans', size: 11 } }
      }
    }
  };

  // Weekly Bar Chart
  weeklyChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [{
      label: 'Workouts per Week',
      data: [],
      backgroundColor: 'rgba(78, 205, 196, 0.7)',
      borderColor: '#4ecdc4',
      borderWidth: 2,
      borderRadius: 6
    }]
  };

  weeklyChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(13, 13, 26, 0.95)',
        titleColor: '#4ecdc4',
        bodyColor: 'rgba(255,255,255,0.8)',
        borderColor: 'rgba(78,205,196,0.3)',
        borderWidth: 1,
        padding: 12
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'rgba(255,255,255,0.35)', font: { family: 'DM Sans', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: {
          color: 'rgba(255,255,255,0.35)',
          stepSize: 1,
          font: { family: 'DM Sans', size: 11 }
        }
      }
    }
  };

  ngOnInit(): void {
    this.buildForm();
    this.loadData();
  }

  private buildForm(): void {
    this.logForm = this.fb.group({
      workoutId: ['', Validators.required],
      date: [new Date(), Validators.required],
      durationMinutes: [30, [Validators.required, Validators.min(1), Validators.max(300)]],
      caloriesBurned: [300, [Validators.required, Validators.min(0), Validators.max(2000)]],
      notes: ['', Validators.maxLength(500)]
    });
  }

  private loadData(): void {
    combineLatest([
      this.userService.getCurrentUser(),
      this.workoutService.getWorkouts()
    ]).pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([user, workouts]) => {
        this.workouts = workouts;

        combineLatest([
          this.progressService.getLogs(user.id),
          this.progressService.getWeeklyStats(user.id),
          this.progressService.getTotalCaloriesBurned(user.id),
          this.progressService.getStreakDays(user.id)
        ]).pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(([logs, weeklyStats, totalCals, streak]) => {
            this.logs = logs;
            this.recentLogs = logs.slice(0, 5);
            this.totalWorkouts = logs.length;
            this.totalCalories = totalCals;
            this.currentStreak = streak;
            this.avgDuration = logs.length
              ? Math.round(logs.reduce((s, l) => s + l.durationMinutes, 0) / logs.length)
              : 0;

            // Build calories chart (last 15 entries reversed)
            const chartLogs = [...logs].reverse().slice(-15);
            this.caloriesChartData = {
              labels: chartLogs.map(l => l.date),
              datasets: [{
                ...this.caloriesChartData.datasets[0],
                data: chartLogs.map(l => l.caloriesBurned)
              }]
            };

            // Build weekly chart
            this.weeklyChartData = {
              labels: weeklyStats.map(w => `W ${w.week.slice(5)}`),
              datasets: [{
                ...this.weeklyChartData.datasets[0],
                data: weeklyStats.map(w => w.totalWorkouts)
              }]
            };

            this.loading = false;
          });
      });
  }

  onLogSubmit(): void {
    if (this.logForm.invalid) return;
    this.saving = true;
    const user = this.userService.currentUserSnapshot;
    if (!user) return;

    const fv = this.logForm.value;
    const workout = this.workouts.find(w => w.id === fv.workoutId);
    const log: ProgressLog = {
      id: `p${Date.now()}`,
      userId: user.id,
      workoutId: fv.workoutId,
      workoutTitle: workout?.title ?? 'Unknown Workout',
      date: (fv.date as Date).toISOString().split('T')[0],
      durationMinutes: fv.durationMinutes,
      caloriesBurned: fv.caloriesBurned,
      notes: fv.notes ?? '',
      completedExercises: workout?.exercises.map(e => e.id) ?? []
    };

    this.progressService.addLog(log).subscribe({
      next: () => {
        this.saving = false;
        this.errorHandler.showSuccess('Workout logged!');
        this.logForm.reset({ date: new Date(), durationMinutes: 30, caloriesBurned: 300 });
        this.loadData();
      },
      error: () => {
        this.saving = false;
        this.errorHandler.handleError('Failed to log workout');
      }
    });
  }

  getCategoryColor(workoutId: string): string {
    const workout = this.workouts.find(w => w.id === workoutId);
    const colors: Record<string, string> = {
      CARDIO: '#ff6b6b', STRENGTH: '#4ecdc4', YOGA: '#a29bfe',
      HIIT: '#fd9644', FLEXIBILITY: '#26de81'
    };
    return workout ? (colors[workout.category] ?? '#888') : '#888';
  }
}
