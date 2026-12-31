
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  @Output() menuToggle = new EventEmitter<void>();

  showProfile = false;

  constructor(private router: Router) {}

  // Toggle sidebar
  toggleMenu(): void {
    this.menuToggle.emit();
  }

  // Toggle profile dropdown
  toggleProfile(): void {
    this.showProfile = !this.showProfile;
  }

  // Logout
  logout(): void {
    this.showProfile = false;

    // Clear login session
    localStorage.clear();
    sessionStorage.clear();

    // Navigate to login page
    this.router.navigate(['admin/login']);
  }

}
