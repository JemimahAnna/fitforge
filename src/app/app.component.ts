import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="app-main">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .app-main {
      padding-top: 64px;
      min-height: calc(100vh - 64px);
    }
  `]
})
export class AppComponent implements OnInit {
  private userService = inject(UserService);

  ngOnInit(): void {
    // Pre-load user
    this.userService.getCurrentUser().subscribe();
  }
}
