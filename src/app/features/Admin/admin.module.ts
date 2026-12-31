import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatIconModule } from '../../shared/mat-icon/mat-icon.module';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { HeaderComponent } from './layout/header/header.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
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

@NgModule({
  declarations: [
    AdminLayoutComponent,
    HeaderComponent,
    SidebarComponent,
    LoginComponent,
    DashboardComponent,
    AdminUsersComponent,
    AddAdminUserComponent,
    LocationsComponent,
    AddLocationComponent,
    RoomManagementComponent,
    AddRoomComponent,
    ReservationsComponent,
    PaymentsComponent,
    InvoiceBillingComponent,
    CustomersComponent,
    ReportsAnalyticsComponent,
    SupportEnquiryComponent,
    SiteSettingsComponent,
    MyProfileComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    AdminRoutingModule
  ]
})
export class AdminModule {}
