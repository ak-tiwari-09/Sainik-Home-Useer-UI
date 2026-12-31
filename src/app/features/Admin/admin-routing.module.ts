import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminUsersComponent } from './admin-users/admin-users.component';
import { AddAdminUserComponent } from './admin-users/add-admin-user/add-admin-user.component';
import { LocationsComponent } from './locations/locations.component';
import { AddLocationComponent } from './locations/add-location/add-location.component';
import { RoomManagementComponent } from './room-management/room-management.component';
import { AddRoomComponent } from './room-management/add-room/add-room.component';
import { ReservationsComponent } from './reservations/reservations.component';
import { PaymentsComponent } from './payments/payments.component';
import { InvoiceBillingComponent } from './invoice-billing/invoice-billing.component';
import { CustomersComponent } from './customers/customers.component';
import { ReportsAnalyticsComponent } from './reports-analytics/reports-analytics.component';
import { SupportEnquiryComponent } from './support-enquiry/support-enquiry.component';
import { SiteSettingsComponent } from './site-settings/site-settings.component';
import { MyProfileComponent } from './profile/my-profile/my-profile.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'admin-users', component: AdminUsersComponent },
      { path: 'admin-users/add-admin-user', component: AddAdminUserComponent },
      { path: 'locations', component: LocationsComponent },
      { path: 'locations/add-location', component: AddLocationComponent },
      { path: 'room-management', component: RoomManagementComponent },
      { path: 'room-management/add-room', component: AddRoomComponent },
      { path: 'reservations', component: ReservationsComponent },
      { path: 'payments', component: PaymentsComponent },
      { path: 'invoices', component: InvoiceBillingComponent },
      { path: 'customers', component: CustomersComponent },
      { path: 'reports-analytics', component: ReportsAnalyticsComponent },
      { path: 'support-enquiry', component: SupportEnquiryComponent },
      { path: 'site-settings', component: SiteSettingsComponent },
      { path: 'my-profile', component: MyProfileComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
