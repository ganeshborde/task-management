import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService, Task } from '../../../services/task-service';
import { UserService, User } from '../../../services/user/user-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Location } from '@angular/common';

@Component({
  selector: 'app-user-detail-component',
  imports: [SHARED_IMPORTS],
  templateUrl: './user-detail-component.html',
  styleUrl: './user-detail-component.css',
})
export class UserDetailsComponent {

  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private router = inject(Router);

  user: User | null = null;
  tasks: Task[] = [];
  loadingUser = true;
  loadingTasks = true;

  constructor(
  private taskService: TaskService,
  private location: Location
) {}

  ngOnInit(): void {  console.log('2');
    const userId = Number(this.route.snapshot.paramMap.get('id'));
    this.fetchUser(userId);
    this.fetchTasks(userId);
  }

  fetchUser(userId: number) {
    this.userService.getUserById(userId).subscribe({
      next: (data) => {
        this.user = data;
        this.loadingUser = false;
      },
      error: (err) => {
        console.error(err);
        this.loadingUser = false;
      }
    });
  }
   
  fetchTasks(userId: number) {
  this.taskService.getTasksByUserId(userId).subscribe({
    next: (data) => {
      this.tasks = data;
      this.loadingTasks = false;
    },
    error: () => {
      this.tasks = [];
      this.loadingTasks = false;
    }
  });
}

     goBack(): void {
  this.location.back();
}
goToDetails(task: Task) {
    if (!task.id) return;
    this.router.navigate(['/tasks', task.id]);
  }

}
