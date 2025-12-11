import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PopupDialogComponent } from '../shared/popup-dialog/popup-dialog';

@Injectable({
  providedIn: 'root'
})
export class PopupService {

  constructor(private dialog: MatDialog) {}

  show(title: string, message: string) {
    this.dialog.open(PopupDialogComponent, {
      width: '350px',
      data: { title, message }
    });
  }
}
