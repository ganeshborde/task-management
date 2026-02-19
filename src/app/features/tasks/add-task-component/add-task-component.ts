import { Component, EventEmitter, Output } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { PopupService } from '../../../services/popup-service';
import { Task, TaskService } from '../../../services/task-service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-task-component',
  imports: [SHARED_IMPORTS],
  templateUrl: './add-task-component.html',
  styleUrl: './add-task-component.css',
})
export class AddTaskComponent {

  @Output() taskAdded = new EventEmitter<Task>();

  priorities: ('Low' | 'Medium' | 'High')[] = ['Low', 'Medium', 'High'];
  status: ('NotStarted' | 'Pendiing' | 'In Progress' | 'Completed')[] = ['NotStarted', 'Pendiing', 'In Progress', 'Completed'];
  newTaskTitle = '';
  newTaskDescription = '';
  newTaskPriority: 'Low' | 'Medium' | 'High' = 'Low';
  newStatus: 'NotStarted' | 'Pendiing' | 'In Progress' | 'Completed' = 'NotStarted';

  newTaskDueDate = '';
  newTaskTags = '';
  tasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private popup: PopupService,
    private location : Location
  ) { }

  addTask() {
    if (!this.newTaskTitle.trim()) {
      this.popup.show('Error', 'Title is required');
      return;
    }

    const payload: Partial<Task> = {
      title: this.newTaskTitle,
      description: this.newTaskDescription,
      priority: this.newTaskPriority,
      dueDate: this.newTaskDueDate || undefined,
      status: this.newStatus || undefined,
      tags: this.newTaskTags
        ? this.newTaskTags.split(',').map(t => t.trim())
        : [],
    };

    this.taskService.createTask(payload).subscribe({
      next: (res) => {
        const newTask: Task = { ...res, id: res.id || (res as any)._id };
        this.taskAdded.emit(newTask);
        this.popup.show('Success', 'Task added successfully!');
        this.resetForm();
      },
      error: () => this.popup.show('Error', 'Failed to add task'),
    });
  }

  private resetForm() {
    this.newTaskTitle = '';
    this.newTaskDescription = '';
    this.newTaskPriority = 'Low';
    this.newTaskDueDate = '';
    this.newTaskTags = '';
  }

  onTaskAdded(task: Task) {
    this.tasks.push(task);
  }
     goBack(): void {
    this.location.back();
  }
}
