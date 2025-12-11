import { Component, EventEmitter, input, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SHARED_IMPORTS } from '../../../../../shared/shared-imports';

@Component({
  selector: 'app-child',
  imports: [SHARED_IMPORTS],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent implements OnChanges {
  @Input() item: String = ''; // incoming property from parent
  @Input('title') childTitle: string = '';

  // @Input() as Signals (Angular 17+)
  title1 = input<string>();

  @Input() items: string[] = [];
  messageToGrandChild = "Hello GrandChild";

  @Input() tasks!: { id: number; name: string };
  @Output() messageEvent = new EventEmitter<string>();
  sendMessage() {
    this.messageEvent.emit('"Button clicked from Child!');
  }



  // Output to parent
  @Output() childEvent = new EventEmitter<string>();

  receiveFromGrandChild(data: string) {
    console.log("Child received:", data);

    // Bubble event upward to Parent
    this.childEvent.emit(data + " → bubbled via Child");
  }

  @Input() value: string = '';


  // life cycles

  // 1. runs before @input
  //✔ Inject services
//✔ Initialize simple variables

  constructor() {
    console.log("constructor — component created!");
  }

  // 2. ✔ Runs whenever an @Input() value changes
  //✔ Runs before ngOnInit()
  // ✔ Runs multiple times (every time input changes)

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['value']) {
      const previous = changes['value'].previousValue;
      const current = changes['value'].currentValue;

      console.log("Previous:", previous);
      console.log("Current:", current);

      // Optional: show in UI
    }
  }
  //3. Runs once after the first ngOnChanges()
//✔ Runs after Angular sets all @Input() values
//✔ Ideal for initialization logic
  ngOnInit() {
    console.log('items', this.items)
    console.log('taks', this.tasks)
  }

//4 ngDoCheck() runs every time Angular runs change detection
// → This can be MANY times (clicks, keypress, async events, timers, etc.)
// ✔ After ngOnInit()
// ✔ Before ngAfterContentChecked()
// ✔ Runs very frequently
  ngDoCheck() {
  console.log("ngDoCheck running...");
}

//5It is used for cleanup — freeing memory & preventing leaks.

// ⏱️ When does it run?

// ✔ When navigating away from a route
// ✔ When an ngIf" removes a component from DOM
// ✔ When parent component is destroyed
// ✔ Before application shuts down

ngOnDestroy() {
  console.log("Component Destroyed!");
}

}