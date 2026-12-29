import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { authGuard } from '../../core/auth.guard';
import { DashboardLayoutComponent } from '../../layout/dashboard-layout/dashboard-layout.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./home/home.module').then((m) => m.HomeModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/login/login.module').then((m) => m.LoginModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./auth/register/register.module').then((m) => m.RegisterModule)
  },
  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      {
        path: 'find-room',
        loadChildren: () => import('./rooms/find-room/find-room.module').then((m) => m.FindRoomModule)
      },
      {
        path: 'my-reservations',
        loadChildren: () => import('./reservations/reservations.module').then((m) => m.ReservationsModule)
      },
      {
        path: 'booking-history',
        loadChildren: () => import('./booking-history/booking-history.module').then((m) => m.BookingHistoryModule)
      },
      {
        path: 'payments-invoices',
        loadChildren: () => import('./payments/payments.module').then((m) => m.PaymentsModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('./profile/profile.module').then((m) => m.ProfileModule)
      },
      {
        path: 'change-password',
        loadChildren: () => import('./change-password/change-password.module').then((m) => m.ChangePasswordModule)
      },
      {
        path: 'help-support',
        loadChildren: () => import('./help-support/help-support.module').then((m) => m.HelpSupportModule)
      },
      {
        path: 'site-settings',
        loadChildren: () => import('./site-settings/site-settings.module').then((m) => m.SiteSettingsModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule {}
