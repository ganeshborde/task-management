import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { HighlightDirective } from "../directives/highlight-directive";
import { ReverseStringPipe } from "../pipes/reverse-string-pipe";
import { MultiplyPipe } from "../pipes/multiply-pipe";
import { PhoneFormatPipe } from "../pipes/phone-format-pipe";
import { ChildComponent } from "../features/tasks/childs/child1/child-component/child-component";
import { GrandChildComponent } from "../features/tasks/childs/child1/child-component/grandchild/grand-child-component/grand-child-component";
import { MatDialogModule } from "@angular/material/dialog";
import { PopupDialogComponent } from "./popup-dialog/popup-dialog";
import { MatButtonModule } from "@angular/material/button";
import { UsersComponent } from "../features/user/users-component/users-component";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { MatListModule } from "@angular/material/list";

export const SHARED_IMPORTS = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  FormsModule,

  RouterModule,
  HighlightDirective,
  ReverseStringPipe,
  MultiplyPipe,
  PhoneFormatPipe,
  ChildComponent,
  GrandChildComponent,
  FormsModule,

  PopupDialogComponent,
  MatSidenavModule,
  MatToolbarModule,
  MatIconModule,
  MatListModule,
  MatButtonModule
]
