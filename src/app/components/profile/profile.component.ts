import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatTabsModule],
  template: `
    <div class="profile-page">
      <div class="profile-hero">
        <div class="hero-inner">
          <span class="hero-eyebrow">My Account</span>
          <h1 class="hero-title">Profile</h1>
        </div>
      </div>
      <div class="profile-tabs-bar">
        <div class="tabs-inner">
          <a routerLink="info" routerLinkActive="tab-active" class="tab-link">
            <span>My Info</span>
          </a>
          <a routerLink="settings" routerLinkActive="tab-active" class="tab-link">
            <span>Settings</span>
          </a>
        </div>
      </div>
      <div class="profile-content">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .profile-page { min-height: 100vh; background: #080810; color: #fff; }
    .profile-hero {
      padding: 60px 24px 40px;
      background: linear-gradient(180deg, #0d0d1a 0%, #080810 100%);
    }
    .hero-inner { max-width: 1400px; margin: 0 auto; }
    .hero-eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px; letter-spacing: 3px; text-transform: uppercase;
      color: #a29bfe; display: block; margin-bottom: 12px;
    }
    .hero-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(48px, 8vw, 88px); line-height: 0.9;
      letter-spacing: 2px; margin: 0; color: #fff;
    }
    .profile-tabs-bar {
      border-bottom: 1px solid rgba(255,255,255,0.08);
      padding: 0 24px;
    }
    .tabs-inner {
      max-width: 1400px; margin: 0 auto;
      display: flex; gap: 0;
    }
    .tab-link {
      padding: 14px 24px;
      font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600;
      color: rgba(255,255,255,0.45); text-decoration: none;
      border-bottom: 2px solid transparent; margin-bottom: -1px;
      transition: color 0.2s, border-color 0.2s;
      &:hover { color: rgba(255,255,255,0.8); }
      &.tab-active { color: #a29bfe; border-bottom-color: #a29bfe; }
    }
    .profile-content {
      max-width: 1400px; margin: 0 auto; padding: 32px 24px 60px;
    }
  `]
})
export class ProfileComponent {}
