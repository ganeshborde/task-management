import { Routes } from '@angular/router';

import { DeleteTask } from './features/tasks/delete-task/delete-task';
import { EditTask } from './features/tasks/edit-task/edit-task';
import { UsersComponent } from './features/user/users-component/users-component';
import { TaskListComponent } from './features/tasks/task-list.component/task-list.component';
import { DashboardComponent } from './home/dashboard/dashboard/dashboard';
import { TaskDetails } from './features/tasks/task-details/task-details';
import { LoginComponent } from './features/login/login/login';

export const routes: Routes = [
  // Login route (first page)
  { path: 'login', component: LoginComponent },

  // Dashboard with child routes
  {
    path: '',
    component: DashboardComponent,
    children: [
      { path: 'tasks', component: TaskListComponent },
      { path: 'tasks/:id', component: TaskDetails },
      { path: 'tasks/:id/edit', component: EditTask },
      { path: 'user', component: UsersComponent },
      { path: '', redirectTo: 'tasks', pathMatch: 'full' } // default inside dashboard
    ]
  },

  // Default redirect to login
  { path: '**', redirectTo: 'login' }
];
