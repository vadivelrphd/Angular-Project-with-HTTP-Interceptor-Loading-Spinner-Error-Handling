import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { UserService } from './services/user';
import { LoadingService } from './services/loading';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>User List</h1>

    <div *ngIf="isLoading | async" class="overlay">
      <div class="spinner"></div>
    </div>

    <ul>
      <li *ngFor="let user of users">
        {{ user.name }} ({{ user.email }})
      </li>
    </ul>
  `,
  styles: [`
    .overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(0,0,0,0.3);
      z-index: 9999;
    }
    .spinner {
      width: 50px; height: 50px;
      border: 5px solid #ccc;
      border-top: 5px solid #007bff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class AppComponent implements OnInit {
  users: any[] = [];
  isLoading: any;   // or Observable<boolean> if you want strict typing

  constructor(private userService: UserService, private loadingService: LoadingService) {}

  ngOnInit(): void {
    // ✅ safe initialization
    this.isLoading = this.loadingService.isLoading$;

    this.userService.getUsers().subscribe({
      next: data => this.users = data,
      error: () => console.log('Error fetching users')
    });
  }
}

