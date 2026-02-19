import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Task, TaskService } from '../../../services/task-service';
import { PopupService } from '../../../services/popup-service';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

const TASK_STATUSES = {
  COMPLETED: 'Completed',
  NOT_STARTED: 'Not Started'
} as const;

type TaskStatus = typeof TASK_STATUSES[keyof typeof TASK_STATUSES];
type TaskPriority = 'Low' | 'Medium' | 'High';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskListComponent implements OnInit, OnDestroy {
  appTitle = 'My Task Manager App';
  tasks: Task[] = [];
  priorities: TaskPriority[] = ['Low', 'Medium', 'High'];

  searchText = '';
  filterPriority: TaskPriority | '' = '';
  filterStatus: TaskStatus | '' = '';

  private destroy$ = new Subject<void>();

  constructor(
    private taskService: TaskService,
    private popup: PopupService,
    private router: Router
  ) {}

  ngOnInit() {
    this.taskService.getAllTasks()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: data => this.tasks = data,
        error: () => this.popup.show('Error', 'Failed to load tasks'),
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onTaskAdded(task: Task) {
    this.tasks.push(task);
  }

  toggleStatus(task: Task) {
    if (!task.id) return;
    const newStatus = task.status === TASK_STATUSES.COMPLETED 
      ? TASK_STATUSES.NOT_STARTED 
      : TASK_STATUSES.COMPLETED;

    this.taskService.updateTask(task.id, { status: newStatus })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => task.status = newStatus,
        error: () => this.popup.show('Error', 'Failed to update status'),
      });
  }

  deleteTask(task: Task) {
    if (!task.id || !confirm('Delete this task?')) return;

    this.taskService.deleteTask(task.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => this.tasks = this.tasks.filter(t => t.id !== task.id),
        error: () => this.popup.show('Error', 'Failed to delete task'),
      });
  }

  goToDetails(task: Task) {
    if (task.id) {
      this.router.navigate(['/tasks', task.id]);
    }
  }

  get filteredTasks(): Task[] {
    return this.tasks.filter(task => {
      const matchTitle = !this.searchText || 
        task.title.toLowerCase().includes(this.searchText.toLowerCase());
      const matchPriority = !this.filterPriority || 
        task.priority === this.filterPriority;
      const matchStatus = !this.filterStatus || 
        task.status === this.filterStatus;

      return matchTitle && matchPriority && matchStatus;
    });
  }

  goToAddTask() {
    this.router.navigate(['/tasks/add']);
  }
}
