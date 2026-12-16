import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/auth.guard';

import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { SectionPlaceholderComponent } from './features/section-placeholder/section-placeholder.component';
import { FindRoomComponent } from './features/rooms/find-room/find-room.component';
import { MyReservationsComponent } from './features/reservations/my-reservations/my-reservations.component';
import { BookingHistoryComponent } from './features/booking-history/booking-history.component';
import { PaymentInvoicesComponent } from './features/payments/payment-invoices/payment-invoices.component';
import { ProfileComponent } from './features/profile/profile.component';
import { ChangePasswordComponent } from './features/change-password/change-password.component';
import { EditComponent } from './features/profile/edit/edit.component';

const routes: Routes = [
  // Public Home Page
  {
    path: '',
    pathMatch: 'full',
    component: HomeComponent
  },

  // Public Login Page
  {
    path: 'login',
    component: LoginComponent
  },

  // Protected Dashboard & User Pages
  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'find-room',
        component: FindRoomComponent
      },
      {
        path: 'my-reservations',
        component: MyReservationsComponent
      },
      {
        path: 'booking-history',
        component: BookingHistoryComponent
      },
      {
        path: 'payments-invoices',
        component: PaymentInvoicesComponent
      },
      {
        path: 'profile',
        component: ProfileComponent
      },
      {
        path: 'change-password',
        component: ChangePasswordComponent
      },

      {
        path: 'edit',
        component: EditComponent
      },
      {
        path: 'help-support',
        component: SectionPlaceholderComponent,
        data: {
          title: 'Help & Support',
          subtitle: 'Get assistance with bookings and welfare stays',
          description: 'Contact branch helpdesks or browse frequently asked questions.'
        }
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
export class AppRoutingModule { }
