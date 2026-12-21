import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { authGuard } from './core/auth.guard';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';

const routes: Routes = [
  // Public Home Page
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule)
  },

  // Public Login Page
  {
    path: 'login',
    loadChildren: () => import('./features/auth/login/login.module').then((m) => m.LoginModule)
  },

  // Public Register Page
  {
    path: 'register',
    loadChildren: () => import('./features/auth/register/register.module').then((m) => m.RegisterModule)
  },

  // Protected Dashboard & User Pages
  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      {
        path: 'find-room',
        loadChildren: () => import('./features/rooms/find-room/find-room.module').then((m) => m.FindRoomModule)
      },
      {
        path: 'my-reservations',
        loadChildren: () => import('./features/reservations/reservations.module').then((m) => m.ReservationsModule)
      },
      {
        path: 'booking-history',
        loadChildren: () => import('./features/booking-history/booking-history.module').then((m) => m.BookingHistoryModule)
      },
      {
        path: 'payments-invoices',
        loadChildren: () => import('./features/payments/payments.module').then((m) => m.PaymentsModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('./features/profile/profile.module').then((m) => m.ProfileModule)
      },
      {
        path: 'change-password',
        loadChildren: () => import('./features/change-password/change-password.module').then((m) => m.ChangePasswordModule)
      },
      {
        path: 'help-support',
        loadChildren: () => import('./features/help-support/help-support.module').then((m) => m.HelpSupportModule)
      },
      {
        path: 'site-settings',
        loadChildren: () => import('./features/site-settings/site-settings.module').then((m) => m.SiteSettingsModule)
      }
    ]
  },

  // Fallback Route
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
