import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

export interface SidebarNavItem {
  label: string;
  route: string;
  icon: 'dashboard' 
  | 'search' 
  | 'reservations' 
  | 'history' 
  | 'payments' 
  | 'settings';
  // | 'profile'  
  // | 'password'
  // | 'support';
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() collapsed = false;
  @Input() mobileOpen = false;
  @Output() navigated = new EventEmitter<void>();
  @Output() logoutRequested = new EventEmitter<void>();

  logoSrc = 'assets/images/sainik logo-1.png';

  constructor(private readonly cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.removeLogoBackground();
  }

  private removeLogoBackground(): void {
    const img = new Image();
    img.src = 'assets/images/sainik logo-1.png';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Sample top-left pixel as the background blue color
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];

      const hardCutoff = 34;
      const softCutoff = 78;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const dist = Math.sqrt(
          (r - bgR) * (r - bgR) +
          (g - bgG) * (g - bgG) +
          (b - bgB) * (b - bgB)
        );

        if (dist <= hardCutoff) {
          data[i + 3] = 0;
        } else if (dist < softCutoff) {
          const factor = (dist - hardCutoff) / (softCutoff - hardCutoff);
          const safeFactor = Math.max(factor, 0.15);
          data[i] = Math.min(255, Math.max(0, Math.round((r - bgR * (1 - factor)) / safeFactor)));
          data[i + 1] = Math.min(255, Math.max(0, Math.round((g - bgG * (1 - factor)) / safeFactor)));
          data[i + 2] = Math.min(255, Math.max(0, Math.round((b - bgB * (1 - factor)) / safeFactor)));
          data[i + 3] = Math.round(255 * factor);
        }
      }

      ctx.putImageData(imageData, 0, 0);
      this.logoSrc = canvas.toDataURL('image/png');
      this.cdr.markForCheck();
    };
  }

  navItems: SidebarNavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Find a Room', route: '/find-room', icon: 'search' },
    { label: 'My Reservations', route: '/my-reservations', icon: 'reservations' },
    { label: 'Booking History', route: '/booking-history', icon: 'history' },
    { label: 'Payments & Invoices', route: '/payments-invoices', icon: 'payments' },
    { label: 'Site Settings', route: '/site-settings', icon: 'settings' }
    // { label: 'My Profile', route: '/profile', icon: 'profile' },
    // { label: 'Change Password', route: '/change-password', icon: 'password' },
    // { label: 'Help & Support', route: '/help-support', icon: 'support' }
  ];

  onNavClick(): void {
    this.navigated.emit();
  }

  logout(): void {
    this.navigated.emit();
    this.logoutRequested.emit();
  }
}
