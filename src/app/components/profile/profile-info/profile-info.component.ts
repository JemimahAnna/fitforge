import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../../services/user.service';
import { ErrorHandlerService } from '../../../services/error-handler.service';
import { AppUser, User, FitnessGoal } from '../../../models';

@Component({
  selector: 'app-profile-info',
  standalone: true,
  imports: [
    CommonModule, NgIf, ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatSelectModule
  ],
  templateUrl: './profile-info.component.html',
  styleUrls: ['./profile-info.component.scss']
})
export class ProfileInfoComponent implements OnInit {
  private userService = inject(UserService);
  private errorHandler = inject(ErrorHandlerService);
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);

  appUser: AppUser | null = null;
  editMode = false;
  saving = false;
  editForm!: FormGroup;

  fitnessGoals = [
    { value: FitnessGoal.WEIGHT_LOSS, label: 'Weight Loss' },
    { value: FitnessGoal.MUSCLE_GAIN, label: 'Muscle Gain' },
    { value: FitnessGoal.ENDURANCE, label: 'Endurance' },
    { value: FitnessGoal.FLEXIBILITY, label: 'Flexibility' },
    { value: FitnessGoal.GENERAL_FITNESS, label: 'General Fitness' }
  ];

  ngOnInit(): void {
    this.userService.getCurrentUser()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(user => {
        this.appUser = new AppUser(user);
        this.buildForm(user);
      });
  }

  private buildForm(user: User): void {
    this.editForm = this.fb.group({
      name: [user.name, [Validators.required, Validators.minLength(2)]],
      email: [user.email, [Validators.required, Validators.email]],
      age: [user.age, [Validators.required, Validators.min(18), Validators.max(80)]],
      weight: [user.weight, [Validators.required, Validators.min(30), Validators.max(300)]],
      height: [user.height, [Validators.required, Validators.min(100), Validators.max(250)]],
      fitnessGoal: [user.fitnessGoal, Validators.required]
    });
  }

  toggleEdit(): void {
    this.editMode = !this.editMode;
    if (!this.editMode && this.appUser) {
      this.buildForm(this.appUser);
    }
  }

  onSave(): void {
    if (this.editForm.invalid) return;
    this.saving = true;
    this.userService.updateUser(this.editForm.value).subscribe({
      next: user => {
        this.appUser = new AppUser(user);
        this.editMode = false;
        this.saving = false;
        this.errorHandler.showSuccess('Profile updated!');
      },
      error: () => {
        this.saving = false;
        this.errorHandler.handleError('Failed to update profile');
      }
    });
  }

  getBmiColor(bmi: number): string {
    if (bmi < 18.5) return '#a29bfe';
    if (bmi < 25) return '#26de81';
    if (bmi < 30) return '#fd9644';
    return '#ff4757';
  }
}
