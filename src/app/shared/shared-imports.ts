import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

// Pipes
import { ReverseStringPipe } from "../pipes/reverse-string-pipe";
import { MultiplyPipe } from "../pipes/multiply-pipe";
import { PhoneFormatPipe } from "../pipes/phone-format-pipe";

// Directives
import { HighlightDirective } from "../directives/highlight-directive";

// Components
import { GrandChildComponent } from "../features/tasks/childs/child1/child-component/grandchild/grand-child-component/grand-child-component";
import { PopupDialogComponent } from "./popup-dialog/popup-dialog";

// Angular Material Modules
import { MatDialogModule } from "@angular/material/dialog";
import { MatButtonModule } from "@angular/material/button";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { MatListModule } from "@angular/material/list";
import { MatSelectModule } from "@angular/material/select";
import { FancyBtnComponent } from "../../adv-component/FancyBtnComponent";
import { TemplateRefDemo } from "../../adv-component/templaterefdemo";

// Shared imports array (for standalone components)
export const SHARED_IMPORTS = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,

  // Pipes & Directives
  ReverseStringPipe,
  MultiplyPipe,
  PhoneFormatPipe,
  HighlightDirective,
  

  // Components
  GrandChildComponent,
  PopupDialogComponent,
  FancyBtnComponent,
  TemplateRefDemo,

  // Angular Material
  MatDialogModule,
  MatButtonModule,
  MatSidenavModule,
  MatToolbarModule,
  MatIconModule,
  MatListModule,
  MatSelectModule
];
