import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PaymentTransaction } from '../payment-invoices/payment-invoices.component';

@Component({
  selector: 'app-view-d',
  templateUrl: './view-d.component.html',
  styleUrls: ['./view-d.component.scss']
})
export class ViewDComponent {
  @Input() transaction: PaymentTransaction | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() download = new EventEmitter<PaymentTransaction>();

  onClose(): void {
    this.close.emit();
  }

  onDownload(): void {
    if (this.transaction) {
      this.download.emit(this.transaction);
    }
  }
}
