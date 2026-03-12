import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { ProgressLog, WeeklyStat } from '../models';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private http = inject(HttpClient);
  private dataUrl = 'assets/data/progress-logs.json';

  private logsSubject = new BehaviorSubject<ProgressLog[]>([]);
  private loaded = false;

  private loadLogs(): Observable<ProgressLog[]> {
    if (this.loaded) {
      return new Observable(observer => {
        observer.next(this.logsSubject.value);
        observer.complete();
      });
    }
    return this.http.get<ProgressLog[]>(this.dataUrl).pipe(
      tap(logs => {
        this.logsSubject.next(logs);
        this.loaded = true;
      })
    );
  }

  getLogs(userId: string): Observable<ProgressLog[]> {
    return this.loadLogs().pipe(
      map(logs => logs.filter(l => l.userId === userId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
    );
  }

  addLog(log: ProgressLog): Observable<ProgressLog> {
    const current = this.logsSubject.value;
    const newLogs = [...current, log];
    this.logsSubject.next(newLogs);
    return new Observable(observer => {
      observer.next(log);
      observer.complete();
    });
  }

  getWeeklyStats(userId: string): Observable<WeeklyStat[]> {
    return this.getLogs(userId).pipe(
      map(logs => {
        const weekMap = new Map<string, WeeklyStat>();
        logs.forEach(log => {
          const date = new Date(log.date);
          const weekStart = this.getWeekStart(date);
          const key = weekStart.toISOString().split('T')[0];
          const existing = weekMap.get(key) ?? {
            week: key,
            totalWorkouts: 0,
            totalCalories: 0,
            totalMinutes: 0
          };
          weekMap.set(key, {
            ...existing,
            totalWorkouts: existing.totalWorkouts + 1,
            totalCalories: existing.totalCalories + log.caloriesBurned,
            totalMinutes: existing.totalMinutes + log.durationMinutes
          });
        });
        return Array.from(weekMap.values())
          .sort((a, b) => new Date(a.week).getTime() - new Date(b.week).getTime())
          .slice(-8);
      })
    );
  }

  getTotalCaloriesBurned(userId: string): Observable<number> {
    return this.getLogs(userId).pipe(
      map(logs => logs.reduce((sum, l) => sum + l.caloriesBurned, 0))
    );
  }

  getStreakDays(userId: string): Observable<number> {
    return this.getLogs(userId).pipe(
      map(logs => {
        if (!logs.length) return 0;
        const sorted = [...logs].sort((a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        let streak = 1;
        for (let i = 1; i < sorted.length; i++) {
          const prev = new Date(sorted[i - 1].date);
          const curr = new Date(sorted[i].date);
          const diff = Math.round((prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24));
          if (diff === 1 || diff === 2) {
            streak++;
          } else {
            break;
          }
        }
        return streak;
      })
    );
  }

  private getWeekStart(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    return d;
  }
}
