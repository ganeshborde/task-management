import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserService, User } from '../../../services/user/user-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-user-component',
  imports: [SHARED_IMPORTS],
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
})
export class UserComponent {
  private userService = inject(UserService);
  private router = inject(Router);

  users: User[] = [];
  loading = true;

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load users', err);
        this.loading = false;
      }
    });
  }

  viewTasks(userId: number) {
    this.router.navigate(['/user', userId]);
  }

  // Navigate to Add User Page
  goToAddUser() {
    this.router.navigate(['/user/add']);
  }

  // Navigate to Add Task Page (if needed)
  goToAddTask() {
    this.router.navigate(['/tasks/add']);
  }

  // Check if row user has specific role
  hasRole(user: User, roleName: string): boolean {
    return user.roles.some(r => r.name === roleName);
  }
}
