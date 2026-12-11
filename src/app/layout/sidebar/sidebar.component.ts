import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface SidebarNavItem {
  label: string;
  route: string;
  icon: 'dashboard' | 'search' | 'reservations' | 'history' | 'payments' | 'profile' | 'support';
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() mobileOpen = false;
  @Output() navigated = new EventEmitter<void>();

  navItems: SidebarNavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Find a Room', route: '/find-room', icon: 'search' },
    { label: 'My Reservations', route: '/my-reservations', icon: 'reservations' },
    { label: 'Booking History', route: '/booking-history', icon: 'history' },
    { label: 'Payments & Invoices', route: '/payments-invoices', icon: 'payments' },
    { label: 'My Profile', route: '/profile', icon: 'profile' },
    { label: 'Help & Support', route: '/help-support', icon: 'support' }
  ];

  onNavClick(): void {
    this.navigated.emit();
  }
}
