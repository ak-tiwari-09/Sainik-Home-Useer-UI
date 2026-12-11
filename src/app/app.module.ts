import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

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
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
