import { Routes } from "@angular/router";
import { LoginComponent } from "./features/login/login/login";
import { EditTask } from "./features/tasks/edit-task/edit-task";
import { TaskDetails } from "./features/tasks/task-details/task-details";
import { TaskListComponent } from "./features/tasks/task-list.component/task-list.component";
import { UserAddComponent } from "./features/user/user-add-component/user-add-component";
import { UserComponent } from "./features/user/user-component/user-component";
import { UserDetailsComponent } from "./features/user/user-detail-component/user-detail-component";
import { DashboardComponent } from "./home/dashboard/dashboard/dashboard";
import { authGuard } from "./guards/login/auth-guard";
import { authChildGuard } from "./guards/login/auth-child-guard";
import { UserSetting } from "./features/user/user-setting/user-setting";
import { userSettingGuardGuard } from "./guards/user/user-setting-guard-guard";
import { AddTaskComponent } from "./features/tasks/add-task-component/add-task-component";

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: DashboardComponent,
    canActivate: [authGuard],
    canActivateChild: [authChildGuard],
    children: [

      { path: 'user/add', component: UserAddComponent },

      {
        path: 'user',
        title: 'Dashboard | My App',
        component: UserComponent,
        canActivateChild: [userSettingGuardGuard],
        children: [
          { path: 'settings', component: UserSetting }
        ]
      },

      // NOT a child of UserComponent
      { path: 'user/:id', component: UserDetailsComponent },

      { path: 'tasks', title:'Task page', component: TaskListComponent },
      { path: 'tasks/add', component: AddTaskComponent },
      { path: 'tasks/:id', component: TaskDetails },
      { path: 'tasks/:id/edit', component: EditTask },

      { path: '', redirectTo: 'user', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];