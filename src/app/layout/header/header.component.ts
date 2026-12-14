import { Component, ElementRef, EventEmitter, HostListener, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { AppTheme, ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  showNotifications = false;
  showProfileMenu = false;
  showThemeMenu = false;

  notifications = [
    {
      title: 'Reservation Confirmed',
      detail: 'Booking ID BW20260045 at Bengaluru Branch is confirmed.',
      time: '2h ago'
    },
    {
      title: 'Reward Points Credited',
      detail: 'You now have 250 Reward Points available.',
      time: '1d ago'
    }
  ];

  constructor(
    private elementRef: ElementRef,
    private authService: AuthService,
    private router: Router,
    public themeService: ThemeService
  ) {}

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  toggleNotifications(event: MouseEvent): void {
    event.stopPropagation();
    this.showNotifications = !this.showNotifications;
    this.showProfileMenu = false;
    this.showThemeMenu = false;
  }

  toggleProfileMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.showProfileMenu = !this.showProfileMenu;
    this.showNotifications = false;
    this.showThemeMenu = false;
  }

  toggleThemeMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.showThemeMenu = !this.showThemeMenu;
    this.showNotifications = false;
    this.showProfileMenu = false;
  }

  selectTheme(theme: AppTheme): void {
    this.themeService.applyTheme(theme);
    this.showThemeMenu = false;
  }

  closeMenus(): void {
    this.showNotifications = false;
    this.showProfileMenu = false;
    this.showThemeMenu = false;
  }

  logout(): void {
    this.closeMenus();
    this.authService.logout();
    this.router.navigate(['/']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }
}
