import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ReservationService } from '../../../../core/reservation.service';
import { ReservationItem } from '../my-reservations/my-reservations.component';

@Component({
  selector: 'app-cancel-booking',
  templateUrl: './cancel-booking.component.html',
  styleUrls: ['./cancel-booking.component.scss']
})
export class CancelBookingComponent implements OnChanges {
  @Input() reservation: ReservationItem | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<{ reservation: ReservationItem; message: string }>();

  reasons: string[] = [
    'Change in travel plans',
    'Booking dates changed',
    'Found alternative accommodation',
    'Personal / Family emergency',
    'Other'
  ];

  selectedReason = '';
  customReason = '';
  errorMessage = '';
  successMessage = '';
  isSubmitting = false;

  constructor(private readonly reservationService: ReservationService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['reservation']) {
      this.selectedReason = '';
      this.customReason = '';
      this.errorMessage = '';
      this.successMessage = '';
      this.isSubmitting = false;
    }
  }

  onClose(): void {
    if (!this.isSubmitting) {
      this.close.emit();
    }
  }

  onConfirmCancellation(): void {
    if (!this.reservation || this.isSubmitting) {
      return;
    }

    this.errorMessage = '';

    if (!this.selectedReason) {
      this.errorMessage = 'Please select a cancellation reason.';
      return;
    }

    if (this.selectedReason === 'Other' && !this.customReason.trim()) {
      this.errorMessage = 'Please enter your cancellation reason.';
      return;
    }

    const reasonText =
      this.selectedReason === 'Other' ? this.customReason.trim() : this.selectedReason;

    this.isSubmitting = true;

    this.reservationService
      .cancelReservation({
        bookingId: this.reservation.bookingId,
        reason: reasonText,
        notes: this.customReason.trim() || undefined
      })
      .subscribe({
        next: (response) => {
          this.isSubmitting = false;
          if (this.reservation) {
            this.reservation.status = 'Cancelled';
            this.reservation.tab = 'cancelled';
            this.successMessage = response.message;
            this.cancelled.emit({
              reservation: this.reservation,
              message: response.message
            });
          }
        },
        error: () => {
          this.isSubmitting = false;
          this.errorMessage = 'Unable to cancel reservation right now. Please try again.';
        }
      });
  }
}
