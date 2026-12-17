import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BookingHistoryRow } from '../booking-history.component';

@Component({
  selector: 'app-view-details',
  templateUrl: './view-details.component.html',
  styleUrls: ['./view-details.component.scss']
})
export class ViewDetailsComponent {
  @Input() booking: BookingHistoryRow | null = null;
  @Output() close = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }
}
