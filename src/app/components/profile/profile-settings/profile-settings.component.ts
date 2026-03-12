import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ErrorHandlerService } from '../../../services/error-handler.service';
import { ProgressService } from '../../../services/progress.service';
import { UserService } from '../../../services/user.service';
import { ConfirmResetDialogComponent } from './confirm-reset-dialog.component';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatButtonModule, MatIconModule,
    MatSlideToggleModule, MatDialogModule
  ],
  templateUrl: './profile-settings.component.html',
  styleUrls: ['./profile-settings.component.scss']
})
export class ProfileSettingsComponent {
  private dialog = inject(MatDialog);
  private errorHandler = inject(ErrorHandlerService);

  notifications = {
    workoutReminders: true,
    progressUpdates: true,
    newWorkouts: false
  };

  darkTheme = true;
  metricUnits = true;

  onThemeToggle(): void {
    if (this.darkTheme) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    this.errorHandler.showSuccess(`Switched to ${this.darkTheme ? 'dark' : 'light'} theme`);
  }

  onUnitsToggle(): void {
    this.errorHandler.showSuccess(`Units: ${this.metricUnits ? 'Metric (kg/cm)' : 'Imperial (lb/in)'}`);
  }

  openResetDialog(): void {
    const ref = this.dialog.open(ConfirmResetDialogComponent, {
      maxWidth: '400px',
      width: '90vw',
      panelClass: 'dark-dialog'
    });

    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.errorHandler.showSuccess('Progress has been reset');
      }
    });
  }
}
