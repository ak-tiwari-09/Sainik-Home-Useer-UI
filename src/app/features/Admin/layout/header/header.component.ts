
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  @Output() menuToggle = new EventEmitter<void>();

  showProfile = false;

  toggleProfile(): void {
    this.showProfile = !this.showProfile;
  }

  toggleMenu(): void {
    this.menuToggle.emit();
  }
}
