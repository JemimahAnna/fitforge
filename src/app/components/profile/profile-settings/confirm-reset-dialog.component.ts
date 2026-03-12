import { Component, inject } from '@angular/core';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-confirm-reset-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="confirm-dialog">
      <div class="dialog-icon">
        <mat-icon>warning</mat-icon>
      </div>
      <h2>Reset All Progress?</h2>
      <p>This will permanently delete all your workout logs and progress data. This action cannot be undone.</p>
      <div class="dialog-actions">
        <button mat-button (click)="close(false)" class="cancel-btn">Cancel</button>
        <button mat-flat-button (click)="close(true)" class="confirm-btn">
          Yes, Reset Everything
        </button>
      </div>
    </div>
  `,
  styles: [`
    .confirm-dialog {
      background: #0d0d1a;
      color: #fff;
      padding: 32px;
      text-align: center;
      border-radius: 16px;
    }
    .dialog-icon {
      width: 64px; height: 64px;
      border-radius: 50%;
      background: rgba(255, 71, 87, 0.15);
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 16px;
      mat-icon { color: #ff4757; font-size: 28px; width: 28px; height: 28px; }
    }
    h2 {
      font-family: 'DM Sans', sans-serif; font-size: 20px; font-weight: 700;
      margin: 0 0 12px; color: #fff;
    }
    p {
      font-family: 'DM Sans', sans-serif; font-size: 14px;
      color: rgba(255,255,255,0.5); margin: 0 0 28px; line-height: 1.6;
    }
    .dialog-actions { display: flex; gap: 12px; justify-content: center; }
    .cancel-btn { color: rgba(255,255,255,0.5) !important; font-family: 'DM Sans', sans-serif !important; }
    .confirm-btn {
      background: #ff4757 !important; color: #fff !important;
      font-family: 'DM Sans', sans-serif !important; font-weight: 700 !important;
      border-radius: 10px !important;
    }
  `]
})
export class ConfirmResetDialogComponent {
  private dialogRef = inject(MatDialogRef<ConfirmResetDialogComponent>);
  close(confirmed: boolean): void { this.dialogRef.close(confirmed); }
}
