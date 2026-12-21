import { Component, ElementRef, EventEmitter, HostListener, OnDestroy, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
[x: string]: any;
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() logoutRequested = new EventEmitter<void>();

  userName = 'Rahul';
  currentTime = '';
  private timerId: ReturnType<typeof setInterval> | null = null;

  get userInitials(): string {
    return this.userName.slice(0, 2).toUpperCase();
  }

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

  ngOnInit(): void {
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
