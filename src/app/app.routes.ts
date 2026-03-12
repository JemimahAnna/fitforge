import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/workouts',
    pathMatch: 'full'
  },
  {
    path: 'workouts',
    loadComponent: () =>
      import('./components/workout-list/workout-list.component').then(m => m.WorkoutListComponent)
  },
  {
    path: 'workouts/:id',
    loadComponent: () =>
      import('./components/workout-detail/workout-detail.component').then(m => m.WorkoutDetailComponent)
  },
  {
    path: 'progress',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/progress-tracker/progress-tracker.component').then(m => m.ProgressTrackerComponent)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/profile/profile.component').then(m => m.ProfileComponent),
    children: [
      {
        path: '',
        redirectTo: 'info',
        pathMatch: 'full'
      },
      {
        path: 'info',
        loadComponent: () =>
          import('./components/profile/profile-info/profile-info.component').then(m => m.ProfileInfoComponent)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./components/profile/profile-settings/profile-settings.component').then(m => m.ProfileSettingsComponent)
      }
    ]
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
