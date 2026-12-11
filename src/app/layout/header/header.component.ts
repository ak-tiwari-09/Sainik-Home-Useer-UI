import { Component, ElementRef, EventEmitter, HostListener, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  showNotifications = false;
  showProfileMenu = false;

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

  constructor(private elementRef: ElementRef) {}

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  toggleNotifications(event: MouseEvent): void {
    event.stopPropagation();
    this.showNotifications = !this.showNotifications;
    this.showProfileMenu = false;
  }

  toggleProfileMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.showProfileMenu = !this.showProfileMenu;
    this.showNotifications = false;
  }

  closeMenus(): void {
    this.showNotifications = false;
    this.showProfileMenu = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }
}
