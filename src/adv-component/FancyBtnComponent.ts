import { Component, ElementRef } from '@angular/core';

@Component({
    selector: 'app-fancybtn',
    template: `
        <h1>{{ title }}</h1>

        <p>
            <label for="firstName">First Name</label>
            <input type="text" #firstName id="firstName">
        </p>

        <p>
            <label for="lastName">Last Name</label>
            <input  type="text" #lastName id="lastName">
        </p>

        <b>Welcome {{ firstName.value }} {{ lastName.value }}</b>

        <p>
            <button (click)="sayHello(firstName, lastName)">Say Hello</button>
        </p>

        <input #nameBox type="text">
<button (click)="show(nameBox.value)">Show</button>
  

        <button class="fancy-button">
            <ng-content></ng-content>
        </button>
    `
})
export class FancyBtnComponent {

    title = 'Fancy Button Component';

    onKeyup(): void {
        // optional handler
    }

    sayHello(firstName: HTMLInputElement, lastName: HTMLInputElement): void {
        alert(`Hello ${firstName.value} ${lastName.value}`);
    }

    show(value: string) {
        console.log(value);
    }

}
