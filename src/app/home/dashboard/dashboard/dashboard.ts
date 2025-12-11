import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-dashboard',
  imports: [SHARED_IMPORTS],
  providers: [DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent  {

}
