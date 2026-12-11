import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { SectionPlaceholderComponent } from './features/section-placeholder/section-placeholder.component';
import { FindRoomComponent } from './features/rooms/find-room/find-room.component';
import { MyReservationsComponent } from './features/reservations/my-reservations/my-reservations.component';
import { BookingHistoryComponent } from './features/booking-history/booking-history.component';
import { PaymentInvoicesComponent } from './features/payments/payment-invoices/payment-invoices.component';
import { ProfileComponent } from './features/profile/profile.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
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
        component:BookingHistoryComponent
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
        path: 'help-support',
        component: SectionPlaceholderComponent,
        data: {
          title: 'Help & Support',
          subtitle: 'Get assistance with bookings and welfare stays',
          description: 'Contact branch helpdesks or browse frequently asked questions.'
        }
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
