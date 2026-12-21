import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReservationItem } from '../my-reservations/my-reservations.component';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent {
  @Input() reservation: ReservationItem | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() cancelRequested = new EventEmitter<ReservationItem>();

  onClose(): void {
    this.close.emit();
  }

  onCancelBooking(): void {
    if (this.reservation) {
      this.cancelRequested.emit(this.reservation);
    }
  }
}
