import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { BookingHistoryComponent } from './booking-history.component';
import { ViewDetailsComponent } from './view-details/view-details.component';

const routes: Routes = [{ path: '', component: BookingHistoryComponent }];

@NgModule({
  declarations: [BookingHistoryComponent, ViewDetailsComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class BookingHistoryModule {}
