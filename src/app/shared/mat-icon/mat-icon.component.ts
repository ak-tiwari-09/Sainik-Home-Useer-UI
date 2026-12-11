import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'mat-icon',
  template: '<ng-content></ng-content>',
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: 'Material Icons';
      font-weight: normal;
      font-style: normal;
      font-size: 24px;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      -webkit-font-smoothing: antialiased;
      user-select: none;
      width: 1em;
      height: 1em;
      vertical-align: middle;
    }
  `]
})
export class MatIconComponent {
  @HostBinding('class.material-icons') isMaterialIcon = true;
  @HostBinding('attr.aria-hidden') ariaHidden = 'true';
}
