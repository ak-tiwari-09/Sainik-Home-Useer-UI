import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { SectionPlaceholderComponent } from './features/section-placeholder/section-placeholder.component';
import { FindRoomComponent } from './features/rooms/find-room/find-room.component';
import { MyReservationsComponent } from './features/reservations/my-reservations/my-reservations.component';
import { BookingHistoryComponent } from './features/booking-history/booking-history.component';
import { PaymentInvoicesComponent } from './features/payments/payment-invoices/payment-invoices.component';
import { ProfileComponent } from './features/profile/profile.component';
import { MatIconModule } from './shared/mat-icon/mat-icon.module';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { ChangePasswordComponent } from './features/change-password/change-password.component';
import { EditComponent } from './features/profile/edit/edit.component';
import { ViewComponent } from './features/reservations/view/view.component';
import { ViewDetailsComponent } from './features/booking-history/view-details/view-details.component';
import { ViewDComponent } from './features/payments/view-d/view-d.component';
import { HelpSupportComponent } from './features/help-support/help-support.component';
import { SiteSettingsComponent } from './features/site-settings/site-settings.component';



@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SidebarComponent,
    HeaderComponent,
    DashboardLayoutComponent,
    SectionPlaceholderComponent,
    FindRoomComponent,
    MyReservationsComponent,
    BookingHistoryComponent,
    PaymentInvoicesComponent,
    ProfileComponent,
    HomeComponent,
    LoginComponent,
    ChangePasswordComponent,
    EditComponent,
    ViewComponent,
    ViewDetailsComponent,
    ViewDComponent,
    HelpSupportComponent,
    SiteSettingsComponent,
  
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
