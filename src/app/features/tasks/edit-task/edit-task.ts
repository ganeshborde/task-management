import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService, Task } from '../../../services/task-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-edit-task',
  imports: [SHARED_IMPORTS],
  templateUrl: './edit-task.html',
  styleUrls: ['./edit-task.css'],
})
export class EditTask {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);

  task: Task = { title: '', status: 'Not Started' };

  priorities = ['Low', 'Medium', 'High'];

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return;

    const id = Number(idParam);          // ***** FIX: convert string → number

    this.taskService.getTaskById(id).subscribe({
      next: (res: Task) => {
        this.task = res;
      },
      error: () => console.error('Failed to load task'),
    });
  }

  saveTask() {
    if (!this.task.id) return;

    this.taskService.updateTask(Number(this.task.id), this.task).subscribe({
      next: () => this.router.navigate(['/tasks', this.task.id]),
      error: () => console.error('Failed to update task'),
    });
  }

  updateTags(tagsString: string) {
    this.task.tags = tagsString
      ? tagsString.split(',').map(t => t.trim())
      : [];
  }
}
