import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-grand-child',
  imports: [],
  templateUrl: './grand-child-component.html',
  styleUrl: './grand-child-component.css',
})
export class GrandChildComponent {
    @Input() grandMessage!: string;

    @Output() grandChildEvent = new EventEmitter<string>();

  sendToChild() {
    this.grandChildEvent.emit("Data from GrandChild");
  }
}
