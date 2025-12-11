import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService, Task } from '../../../services/task-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-edit-task',
  imports: [SHARED_IMPORTS],
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.css',
})
export class EditTask {
     
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);

  task: Task | undefined;

  priorities = ['Low', 'Medium', 'High'];

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);

    // Defensive copy so UI does not modify original until saved
    if (this.task) {
      this.task = { ...this.task };
    }
  }

  saveTask() {
    if (!this.task) return;

    this.taskService.updateTask(this.task);
    this.router.navigate(['/tasks', this.task.id]);
  }
}
