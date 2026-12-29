import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  template: `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <div class="admin-brand">
          <div class="brand-badge">SW</div>
          <div class="brand-text">
            <strong>Sainik Welfare</strong>
            <span>Admin Portal</span>
          </div>
        </div>

        <nav class="admin-nav">
          <a routerLink="/admin/dashboard" routerLinkActive="active">
            <mat-icon>dashboard</mat-icon>
            <span>Dashboard</span>
          </a>
          <a routerLink="/admin/reservations" routerLinkActive="active">
            <mat-icon>event_note</mat-icon>
            <span>Reservations</span>
          </a>
          <a routerLink="/admin/room-management" routerLinkActive="active">
            <mat-icon>hotel</mat-icon>
            <span>Room Management</span>
          </a>
          <a routerLink="/admin/locations" routerLinkActive="active">
            <mat-icon>location_on</mat-icon>
            <span>Locations</span>
          </a>
          <a routerLink="/admin/customers" routerLinkActive="active">
            <mat-icon>groups</mat-icon>
            <span>Customers</span>
          </a>
          <a routerLink="/admin/payments" routerLinkActive="active">
            <mat-icon>payments</mat-icon>
            <span>Payments</span>
          </a>
          <a routerLink="/admin/invoice-billing" routerLinkActive="active">
            <mat-icon>receipt_long</mat-icon>
            <span>Invoice & Billing</span>
          </a>
          <a routerLink="/admin/reports-analytics" routerLinkActive="active">
            <mat-icon>bar_chart</mat-icon>
            <span>Reports & Analytics</span>
          </a>
          <a routerLink="/admin/admin-users" routerLinkActive="active">
            <mat-icon>admin_panel_settings</mat-icon>
            <span>Admin Users</span>
          </a>
          <a routerLink="/admin/support-enquiry" routerLinkActive="active">
            <mat-icon>support_agent</mat-icon>
            <span>Support & Enquiry</span>
          </a>
          <a routerLink="/admin/site-settings" routerLinkActive="active">
            <mat-icon>settings</mat-icon>
            <span>Site Settings</span>
          </a>
        </nav>

        <div class="admin-sidebar-footer">
          <button type="button" class="admin-logout-btn" (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main class="admin-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .admin-shell {
      display: flex;
      min-height: 100vh;
      background: #f4f7fb;
    }
    .admin-sidebar {
      width: 250px;
      background: #0f2554;
      color: #e2e8f0;
      display: flex;
      flex-direction: column;
      padding: 20px 14px;
      flex-shrink: 0;
    }
    .admin-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 8px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      margin-bottom: 16px;
    }
    .brand-badge {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: #2563eb;
      color: #ffffff;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
    .brand-text {
      display: flex;
      flex-direction: column;
      strong { font-size: 15px; color: #ffffff; }
      span { font-size: 11px; color: #93c5fd; }
    }
    .admin-nav {
      display: flex;
      flex-direction: column;
      gap: 4px;
      flex: 1;
      a {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 8px;
        color: #cbd5e1;
        text-decoration: none;
        font-size: 13.5px;
        font-weight: 500;
        transition: background 0.15s ease, color 0.15s ease;
        mat-icon { font-size: 18px; width: 18px; height: 18px; }
        &:hover { background: rgba(255, 255, 255, 0.08); color: #ffffff; }
        &.active { background: #1d4ed8; color: #ffffff; }
      }
    }
    .admin-sidebar-footer {
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
    }
    .admin-logout-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 12px;
      border: 1px solid rgba(248, 113, 113, 0.45);
      border-radius: 8px;
      background: rgba(220, 38, 38, 0.14);
      color: #fecaca;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      &:hover { background: rgba(220, 38, 38, 0.28); color: #ffffff; }
    }
    .admin-main {
      flex: 1;
      min-width: 0;
      padding: 24px;
      overflow-y: auto;
    }
    @media (max-width: 900px) {
      .admin-shell { flex-direction: column; }
      .admin-sidebar { width: 100%; }
    }
  `]
})
export class AdminLayoutComponent {
  constructor(private readonly router: Router) {}

  logout(): void {
    this.router.navigate(['/admin/login']);
  }
}
