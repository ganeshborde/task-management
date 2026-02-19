import {
    Component,
    ViewChild,
    TemplateRef,
    ViewContainerRef
} from '@angular/core';

@Component({
    selector: 'temp-ref-demo',
    template: `
        <h2>TemplateRef Demo</h2>

<button (click)="showTemplate()">Show Template</button>

<!-- Template definition -->
<ng-template #myTemplate>
  <div style="margin-top:10px; color: green;">
    ✅ Hello! Template loaded dynamically.
  </div>
</ng-template>

<!-- Container where template will render -->
<div #container></div>

    `
})
export class TemplateRefDemo{

    // Reference to ng-template
    @ViewChild('myTemplate')
    template!: TemplateRef<any>;

    // Container to insert template
    @ViewChild('container', { read: ViewContainerRef })
    viewContainer!: ViewContainerRef;

    showTemplate() {
        this.viewContainer.clear(); // optional: clear old views
        this.viewContainer.createEmbeddedView(this.template);
    }
}
