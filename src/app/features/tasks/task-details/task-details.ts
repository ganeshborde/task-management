import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService, Task } from '../../../services/task-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-details',
  imports: [SHARED_IMPORTS, CommonModule],
  templateUrl: './task-details.html',
  styleUrls: ['./task-details.css'],
})
export class TaskDetails {

  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);

  task: Task | undefined;
  id!: number;

  ngOnInit(): void {
    const paramId = this.route.snapshot.paramMap.get('id');
    if (!paramId) return;

    // Convert route string to number
    this.id = Number(paramId);

    // Load task by numeric ID
    this.taskService.getTaskById(this.id).subscribe({
      next: (res: Task) => {
        this.task = res;
      },
      error: (err) => console.error('Failed to load task', err)
    });
  }
}
