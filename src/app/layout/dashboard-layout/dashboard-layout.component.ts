import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent {
  isSidebarCollapsed = false;
  isMobileSidebarOpen = false;
  showLogoutModal = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onToggleSidebar(): void {
    if (window.innerWidth <= 992) {
      this.isMobileSidebarOpen = !this.isMobileSidebarOpen;
    } else {
      this.isSidebarCollapsed = !this.isSidebarCollapsed;
    }
  }

  closeMobileSidebar(): void {
    this.isMobileSidebarOpen = false;
  }

  openLogoutModal(): void {
    this.showLogoutModal = true;
  }

  closeLogoutModal(): void {
    this.showLogoutModal = false;
  }

  confirmLogout(): void {
    this.showLogoutModal = false;
    this.authService.logoutApi().subscribe(() => {
      this.router.navigate(['/']);
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 992 && this.isMobileSidebarOpen) {
      this.isMobileSidebarOpen = false;
    }
  }
}
