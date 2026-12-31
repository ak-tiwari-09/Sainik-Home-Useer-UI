
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

  @Input() isCollapsed = false;
  @Input() isMobileOpen = false;

  @Output() collapsedChange = new EventEmitter<boolean>();
  @Output() closeMenu = new EventEmitter<void>();

  menuItems = [
    { name: 'Dashboard', icon: 'dashboard', route: '/admin/dashboard' },
    { name: 'Reservations', icon: 'calendar_month', route: '/admin/reservations' },
    { name: 'Locations / Branches', icon: 'location_on', route: '/admin/locations' },
    // { name: 'Room Management', icon: 'hotel', route: '/admin/rooms' },
    {
      name: 'Room Management',
      icon: 'hotel',
      route: '/admin/room-management'
    },
    { name: 'Customers', icon: 'groups', route: '/admin/customers' },
    { name: 'Payments', icon: 'payments', route: '/admin/payments' },
    { name: 'Invoices & Billing', icon: 'receipt_long', route: '/admin/invoices' },
    // { name: 'Reports & Analytics', icon: 'bar_chart', route: '/admin/reports' },
    {
      name: 'Reports & Analytics',
      icon: 'bar_chart',
      route: '/admin/reports-analytics'
    },
    // { name: 'Notifications', icon: 'notifications', route: '/admin/notifications', badge: 2 },
    // { name: 'Support / Enquiries', icon: 'support_agent', route: '/admin/support' },
    {
      name: 'Support / Enquiry',
      icon: 'support_agent',
      route: '/admin/support-enquiry'
    },
    {
    name: 'Site Settings',
    icon: 'settings',
    route: '/admin/site-settings'
  },
  {
  name: 'Admin Users',
  icon: 'manage_accounts',
  route: '/admin/admin-users'
},

    // { name: 'Settings', icon: 'settings', route: '/admin/settings' }
  ];

  toggleSidebar(): void {
    this.collapsedChange.emit(!this.isCollapsed);
  }

  closeMobileSidebar(): void {
    this.closeMenu.emit();
  }

  logout(): void {
    // Connect your authentication logout API here.
    window.location.href = 'admin/login';
  }
}
