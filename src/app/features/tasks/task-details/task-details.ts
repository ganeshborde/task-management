import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService, Task } from '../../../services/task-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-details',
  imports: [SHARED_IMPORTS,CommonModule],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
   
   private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);

  task: Task| undefined;
  Id!: number;

  ngOnInit(): void {
    this.Id = Number(this.route.snapshot.paramMap.get('id'));
        this.task = this.taskService.getTaskById(this.Id);
  }
}
