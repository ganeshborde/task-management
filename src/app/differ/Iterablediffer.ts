import { IterableDiffers, Component } from "@angular/core";

@Component({
    selector: 'app-iterable-differ',
    template: ''
})
export class Iterablediffer {

    constructor(private differs: IterableDiffers) { }

    // ngOnInit() {
    //     this.differ = this.differs.find(this.items).create();
    // }

    // ngDoCheck() {
    //     const changes = this.differ.diff(this.items);
    //     if (changes) {
    //         console.log('List changed');
    //     }
    // }

}