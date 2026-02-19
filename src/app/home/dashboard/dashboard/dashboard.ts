import { DatePipe } from '@angular/common';
import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren
} from '@angular/core';
import { Router } from '@angular/router';


import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-dashboard',
  imports: [SHARED_IMPORTS],
  providers: [DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  students: string[] = ['Nancy', 'Drew'];

  @ViewChildren('taskItem')
  taskItems!: QueryList<ElementRef<HTMLLIElement>>;

  @ViewChild('taskInput')
  taskInput!: ElementRef<HTMLInputElement>;

  constructor(private router: Router) { }

  ngAfterViewInit(): void {
    this.taskInput.nativeElement.focus();

    this.taskItems.changes.subscribe(items => {
      console.log('Task items changed:', items.length);
    });
  }

  focusInput(): void {
    this.taskInput.nativeElement.focus();
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);

    this.taskItems.forEach(item =>
      console.log(item.nativeElement.textContent)
    );
  }
}
