import { Component, ElementRef, EventEmitter, HostListener, OnDestroy, OnInit, Output } from '@angular/core';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() logoutRequested = new EventEmitter<void>();

  userName = '';
  userRole = '';
  currentTime = '';
  private timerId: ReturnType<typeof setInterval> | null = null;

  get userInitials(): string {
    const clean = (this.userName || 'US').trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  showNotifications = false;
  showProfileMenu = false;

  notifications = [
    {
      title: 'Reservation Confirmed',
      detail: 'Booking ID BW20260045 at Bengaluru Branch is confirmed.',
      time: '2h ago',
      icon: 'hotel',
      unread: true
    },
    {
      title: 'Reward Points Credited',
      detail: 'You now have 250 Reward Points available.',
      time: '1d ago',
      icon: 'stars',
      unread: true
    },
    {
      title: 'Payment Receipt Ready',
      detail: 'Invoice for your recent stay is available to download.',
      time: '2d ago',
      icon: 'receipt_long',
      unread: false
    }
  ];

  get unreadCount(): number {
    return this.notifications.filter((n) => n.unread).length;
  }

  markAllRead(event: MouseEvent): void {
    event.stopPropagation();
    this.notifications = this.notifications.map((n) => ({ ...n, unread: false }));
  }

  markAsRead(item: { unread: boolean }, event: MouseEvent): void {
    event.stopPropagation();
    item.unread = false;
  }

  constructor(
    private elementRef: ElementRef,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.userName = this.authService.getDisplayName();
    this.userRole = this.authService.getUserRole();
    this.updateTime();
    this.timerId = setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  private updateTime(): void {
    this.currentTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).toLowerCase();
  }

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

  logout(): void {
    this.closeMenus();
    this.logoutRequested.emit();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeMenus();
    }
  }
}
