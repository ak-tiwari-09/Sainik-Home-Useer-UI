import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { MyReservationsComponent } from './my-reservations/my-reservations.component';
import { ViewComponent } from './view/view.component';
import { CancelBookingComponent } from './cancel-booking/cancel-booking.component';

const routes: Routes = [{ path: '', component: MyReservationsComponent }];

@NgModule({
  declarations: [MyReservationsComponent, ViewComponent, CancelBookingComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class ReservationsModule {}
