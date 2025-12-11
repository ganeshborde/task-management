import { Component, inject } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from '../../../services/api-service';
import { PopupService } from '../../../services/popup-service';
import { PopupDialogComponent } from '../../../shared/popup-dialog/popup-dialog';
import { Router } from '@angular/router';
import { TaskService, Task } from '../../../services/task-service';

@Component({
  selector: 'app-task-list.component',
  standalone: true,
  imports: [SHARED_IMPORTS],
  providers: [DatePipe],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  private http = inject(HttpClient);
  datePipe = inject(DatePipe);
  private router = inject(Router);

  constructor(
    private apiservice: ApiService,
    private dialog: MatDialog,
    private popup: PopupService,
    private taskService: TaskService
  ) {}

  appTitle: string = 'My Task Manager App';

  tasks: Task[] = [];   

priorities = ['Low', 'Medium', 'High'];
  newTaskTitle = '';
  newTaskDescription = '';       // NEW
  newTaskPriority: 'Low' | 'Medium' | 'High' = 'Low'; // NEW

  myClasses: string = 'btn btn-primary active';

  isPopupVisible = false;
  popupTitle = '';
  popupMessage = '';
  newTaskCompleted: boolean = false;

  // ----------------------------------------------------
  // ✅ Add new task with title + description + priority
  // ----------------------------------------------------
  addTask() {
  if (!this.newTaskTitle.trim()) return;

  this.taskService.addTask(
    this.newTaskTitle,
    this.newTaskDescription,
    this.newTaskPriority,
    this.newTaskCompleted
  );

  

  this.tasks = this.taskService.getAllTasks();

  // Reset inputs
  this.newTaskTitle = '';
  this.newTaskDescription = '';
  this.newTaskPriority = 'Low';
  this.newTaskCompleted = false;

  this.popup.show('Success', 'Task added successfully!');
}

 toggleStatus(taskId: number) {
    this.taskService.toggleTaskStatus(taskId);

    // Refresh list (if service returns updated list)
    this.tasks = this.taskService.getAllTasks();
  }
  // delete task

  deleteTask(taskId: number) {
  if (confirm('Are you sure you want to delete this task?')) {
    this.taskService.deleteTask(taskId);
    this.tasks = this.taskService.getAllTasks();
    this.popup.show('Success', 'Task deleted successfully!');
  }
}


  // Navigate to details page
  goToDetails(id: number) {
    this.router.navigate(['/tasks', id]);
  }

  fetchData() {
    this.apiservice.getData().subscribe({
      next: data => console.log('DATA FROM SERVICE ==>', data),
      error: err => console.error('ERROR FROM SERVICE ==>', err)
    });
  }

  showPopup() {
    this.popupTitle = 'Info';
    this.popupMessage = 'This is a custom popup';
    this.isPopupVisible = true;
  }

  closePopup() {
    this.isPopupVisible = false;
  }

  openPopup() {
    this.dialog.open(PopupDialogComponent, {
      width: '350px',
      data: { title: 'Success', message: 'Your operation completed successfully!' }
    });
  }

  showPopupGeneric() {
    this.popup.show('Success', 'Task added successfully!');
  }

  postDemoData() {
    const payload = { title: 'Demo from TaskList', body: 'This is a sample test', userId: 1 };
    this.apiservice.createDemo(payload).subscribe({
      next: () => this.popup.show('Success', 'Post request sent successfully!'),
      error: () => this.popup.show('Error', 'Post request failed!')
    });
  }

  ngOnInit() {
    this.tasks = this.taskService.getAllTasks();
  }
}
