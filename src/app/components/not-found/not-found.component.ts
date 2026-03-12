import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="not-found-page">
      <div class="glitch-container">
        <span class="glitch-text" data-text="404">404</span>
      </div>
      <h2>Page Not Found</h2>
      <p>Looks like you took a wrong turn at the gym. This page doesn't exist.</p>
      <a routerLink="/workouts" mat-flat-button class="home-btn">
        <mat-icon>arrow_back</mat-icon>
        Back to Workouts
      </a>
    </div>
  `,
  styles: [`
    .not-found-page {
      min-height: 100vh;
      background: #080810;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 40px 24px;
      gap: 16px;
      color: #fff;
    }
    .glitch-container { margin-bottom: 16px; }
    .glitch-text {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(100px, 20vw, 200px);
      letter-spacing: 8px;
      color: #e8ff47;
      position: relative;
      display: block;
      line-height: 1;
      text-shadow: 2px 0 #ff4757, -2px 0 #4ecdc4;
      animation: glitch 2s infinite;
    }
    @keyframes glitch {
      0%, 90%, 100% { text-shadow: 2px 0 #ff4757, -2px 0 #4ecdc4; }
      92% { text-shadow: -2px 0 #ff4757, 2px 0 #4ecdc4; transform: translateX(2px); }
      94% { text-shadow: 2px 0 #ff4757, -2px 0 #4ecdc4; transform: translateX(-2px); }
      96% { text-shadow: none; transform: translateX(0); }
    }
    h2 {
      font-family: 'DM Sans', sans-serif;
      font-size: 28px;
      font-weight: 700;
      margin: 0;
    }
    p {
      font-family: 'DM Sans', sans-serif;
      font-size: 16px;
      color: rgba(255,255,255,0.5);
      max-width: 360px;
      margin: 0;
      line-height: 1.7;
    }
    .home-btn {
      background: #e8ff47 !important;
      color: #000 !important;
      font-family: 'DM Sans', sans-serif !important;
      font-weight: 700 !important;
      border-radius: 12px !important;
      height: 48px !important;
      padding: 0 24px !important;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
    }
  `]
})
export class NotFoundComponent {}
