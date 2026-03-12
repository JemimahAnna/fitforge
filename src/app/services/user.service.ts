import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, map } from 'rxjs';
import { User } from '../models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private dataUrl = 'assets/data/users.json';

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  getCurrentUser(): Observable<User> {
    if (this.currentUserSubject.value) {
      return new Observable(observer => {
        observer.next(this.currentUserSubject.value as User);
        observer.complete();
      });
    }
    return this.http.get<User[]>(this.dataUrl).pipe(
      map(users => users[0]),
      tap(user => this.currentUserSubject.next(user))
    );
  }

  updateUser(updates: Partial<User>): Observable<User> {
    const current = this.currentUserSubject.value;
    if (!current) throw new Error('No current user');
    const updated: User = { ...current, ...updates };
    this.currentUserSubject.next(updated);
    return new Observable(observer => {
      observer.next(updated);
      observer.complete();
    });
  }

  get currentUserSnapshot(): User | null {
    return this.currentUserSubject.value;
  }
}
