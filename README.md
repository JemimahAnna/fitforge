# ⚡ FitForge — Fitness & Workout Tracker

A production-ready Angular 17+ fitness tracking application with a striking dark UI.

## Tech Stack

- **Framework**: Angular 17+ (standalone components)
- **Language**: TypeScript (strict mode)
- **UI**: Angular Material v17
- **Charts**: ng2-charts + Chart.js
- **State**: RxJS BehaviorSubject
- **Styling**: Custom SCSS with Bebas Neue + DM Sans typography

## Design

- **Aesthetic**: Industrial dark with electric yellow (#e8ff47) accents
- **Typography**: Bebas Neue (display) + DM Sans (body) + JetBrains Mono (labels)
- **Color**: Dark backgrounds (#080810, #0d0d1a) with punchy category colors

## Features

- 🏋️ 8 diverse workout plans (Cardio, Strength, Yoga, HIIT, Flexibility)
- 📊 Progress charts (calories line chart, weekly bar chart)
- 👤 User profile with BMI calculator
- 🔍 Workout search + filter by category & difficulty
- 📝 Log workouts with reactive forms + full validation
- 🎯 Current streak tracking
- 🌙 Dark/light theme toggle

## Project Structure

```
src/
├── app/
│   ├── models/              # TypeScript interfaces & classes
│   ├── services/            # WorkoutService, UserService, ProgressService
│   ├── pipes/               # FilterWorkoutsPipe, DurationFormatPipe
│   ├── directives/          # HighlightCompletedDirective, TooltipDirective
│   ├── guards/              # AuthGuard
│   ├── interceptors/        # Error HTTP interceptor
│   └── components/
│       ├── navbar/
│       ├── workout-list/
│       ├── workout-detail/
│       ├── progress-tracker/
│       ├── profile/
│       │   ├── profile-info/
│       │   └── profile-settings/
│       └── not-found/
├── assets/data/             # Mock JSON data
└── styles.scss              # Global Material theme
```

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
ng serve
```
Open: http://localhost:4200

### 3. Build for production
```bash
ng build
```

## npm install command

```bash
npm install @angular/core@^17 @angular/common@^17 @angular/compiler@^17 \
  @angular/platform-browser@^17 @angular/platform-browser-dynamic@^17 \
  @angular/router@^17 @angular/forms@^17 @angular/animations@^17 \
  @angular/material@^17 @angular/cdk@^17 \
  chart.js@^4.4.0 ng2-charts@^5.0.4 \
  rxjs@~7.8.0 zone.js@~0.14.2 tslib@^2.3.0

npm install --save-dev @angular/cli@^17 @angular/compiler-cli@^17 \
  @angular-devkit/build-angular@^17 typescript@~5.2.2
```

## Routes

| Path | Component |
|------|-----------|
| `/` | → `/workouts` |
| `/workouts` | WorkoutListComponent |
| `/workouts/:id` | WorkoutDetailComponent |
| `/progress` | ProgressTrackerComponent (guarded) |
| `/profile/info` | ProfileInfoComponent (guarded) |
| `/profile/settings` | ProfileSettingsComponent (guarded) |
| `**` | NotFoundComponent |
