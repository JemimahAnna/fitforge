import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { ProgressService } from '../../../services/progress.service';
import { UserService } from '../../../services/user.service';
import { ErrorHandlerService } from '../../../services/error-handler.service';
import { ProgressLog, WorkoutPlan } from '../../../models';

export interface LogDialogData {
  workout: WorkoutPlan;
}

@Component({
  selector: 'app-log-workout-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatButtonModule, MatFormFieldModule, MatInputModule,
    MatDatepickerModule, MatNativeDateModule, MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <div class="dialog-header">
        <h2 class="dialog-title">Log Workout</h2>
        <p class="dialog-subtitle">{{ data.workout.title }}</p>
        <button mat-icon-button (click)="close()" class="close-btn">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="dialog-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="date">
          <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
          <mat-error *ngIf="form.get('date')?.hasError('required')">Date is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Duration (minutes)</mat-label>
          <input matInput type="number" formControlName="durationMinutes" min="1" max="300">
          <mat-icon matSuffix>timer</mat-icon>
          <mat-error *ngIf="form.get('durationMinutes')?.hasError('required')">Duration is required</mat-error>
          <mat-error *ngIf="form.get('durationMinutes')?.hasError('min')">Minimum 1 minute</mat-error>
          <mat-error *ngIf="form.get('durationMinutes')?.hasError('max')">Maximum 300 minutes</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Calories Burned</mat-label>
          <input matInput type="number" formControlName="caloriesBurned" min="0" max="2000">
          <mat-icon matSuffix>local_fire_department</mat-icon>
          <mat-error *ngIf="form.get('caloriesBurned')?.hasError('required')">Calories required</mat-error>
          <mat-error *ngIf="form.get('caloriesBurned')?.hasError('min')">Must be 0 or greater</mat-error>
          <mat-error *ngIf="form.get('caloriesBurned')?.hasError('max')">Maximum 2000 calories</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Notes (optional)</mat-label>
          <textarea matInput formControlName="notes" rows="3" maxlength="500"
            placeholder="How did it go? Any PRs?"></textarea>
          <mat-hint align="end">{{ (form.get('notes')?.value || '').length }}/500</mat-hint>
        </mat-form-field>

        <div class="dialog-actions">
          <button mat-button type="button" (click)="close()" class="cancel-btn">Cancel</button>
          <button mat-flat-button type="submit" [disabled]="form.invalid || saving" class="save-btn">
            <mat-icon>save</mat-icon>
            {{ saving ? 'Saving...' : 'Log Workout' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .dialog-container {
      background: #0d0d1a;
      color: #fff;
      padding: 0;
      min-width: 420px;
      max-width: 100%;
      border-radius: 16px;
      overflow: hidden;
    }
    .dialog-header {
      padding: 28px 28px 20px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      position: relative;
    }
    .dialog-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 28px;
      letter-spacing: 1px;
      color: #e8ff47;
      margin: 0 0 4px;
    }
    .dialog-subtitle {
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      color: rgba(255,255,255,0.5);
      margin: 0;
    }
    .close-btn {
      position: absolute;
      top: 20px;
      right: 20px;
      color: rgba(255,255,255,0.4);
    }
    .dialog-form {
      padding: 24px 28px 28px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .full-width { width: 100%; }
    ::ng-deep {
      .mat-mdc-form-field-flex { background: rgba(255,255,255,0.05) !important; }
      .mdc-notched-outline__leading,
      .mdc-notched-outline__notch,
      .mdc-notched-outline__trailing {
        border-color: rgba(255,255,255,0.15) !important;
      }
      .mat-mdc-input-element,
      .mat-mdc-floating-label,
      textarea {
        color: #fff !important;
        font-family: 'DM Sans', sans-serif !important;
      }
      .mat-mdc-form-field-icon-suffix .mat-icon { color: rgba(255,255,255,0.3) !important; }
    }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 8px;
    }
    .cancel-btn {
      color: rgba(255,255,255,0.5) !important;
      font-family: 'DM Sans', sans-serif !important;
    }
    .save-btn {
      background: #e8ff47 !important;
      color: #000 !important;
      font-family: 'DM Sans', sans-serif !important;
      font-weight: 700 !important;
      border-radius: 10px !important;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    @media (max-width: 480px) {
      .dialog-container { min-width: 300px; }
    }
  `]
})
export class LogWorkoutDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private progressService = inject(ProgressService);
  private userService = inject(UserService);
  private errorHandler = inject(ErrorHandlerService);
  private dialogRef = inject(MatDialogRef<LogWorkoutDialogComponent>);

  @Inject(MAT_DIALOG_DATA) data: LogDialogData;

  form!: FormGroup;
  saving = false;

  constructor(@Inject(MAT_DIALOG_DATA) public dialogData: LogDialogData) {
    this.data = dialogData;
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      date: [new Date(), Validators.required],
      durationMinutes: [this.data.workout.duration, [Validators.required, Validators.min(1), Validators.max(300)]],
      caloriesBurned: [300, [Validators.required, Validators.min(0), Validators.max(2000)]],
      notes: ['', Validators.maxLength(500)]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const user = this.userService.currentUserSnapshot;
    if (!user) return;

    const formValue = this.form.value;
    const log: ProgressLog = {
      id: `p${Date.now()}`,
      userId: user.id,
      workoutId: this.data.workout.id,
      workoutTitle: this.data.workout.title,
      date: (formValue.date as Date).toISOString().split('T')[0],
      durationMinutes: formValue.durationMinutes,
      caloriesBurned: formValue.caloriesBurned,
      notes: formValue.notes ?? '',
      completedExercises: this.data.workout.exercises.map(e => e.id)
    };

    this.progressService.addLog(log).subscribe({
      next: () => {
        this.saving = false;
        this.errorHandler.showSuccess('Workout logged successfully!');
        this.dialogRef.close(log);
      },
      error: () => {
        this.saving = false;
        this.errorHandler.handleError('Failed to log workout');
      }
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}
