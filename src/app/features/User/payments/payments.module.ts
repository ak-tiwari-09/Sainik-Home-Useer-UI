import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { PaymentInvoicesComponent } from './payment-invoices/payment-invoices.component';
import { ViewDComponent } from './view-d/view-d.component';

const routes: Routes = [{ path: '', component: PaymentInvoicesComponent }];

@NgModule({
  declarations: [PaymentInvoicesComponent, ViewDComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class PaymentsModule {}
