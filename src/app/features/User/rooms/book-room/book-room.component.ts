import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth.service';
import { LocationService } from '../../../../core/location.service';
import { ReservationService } from '../../../../core/reservation.service';
import { RoomCard } from '../find-room/find-room.component';

export type BookingStep = 'details' | 'payment' | 'success';

@Component({
  selector: 'app-book-room',
  templateUrl: './book-room.component.html',
  styleUrls: ['./book-room.component.scss']
})
export class BookRoomComponent implements OnInit, OnChanges {
  @Input() room: RoomCard | null = null;
  @Input() checkInDate = '';
  @Input() checkOutDate = '';
  @Input() guests = 1;

  @Output() close = new EventEmitter<void>();
  @Output() booked = new EventEmitter<{ bookingId: string; message: string }>();

  step: BookingStep = 'details';

  guestForm = {
    guestProfileId: 1,
    guestName: 'Pratiksha M',
    serviceId: 'ESM-458921',
    phone: '+91 98765 43210',
    email: 'pratiksha456@gmail.com',
    adults: 1,
    children: 0,
    specialRequests: ''
  };

  paymentMethods = ['UPI', 'Credit / Debit Card', 'Net Banking', 'Pay at Guest House'];
  selectedPaymentMethod = 'UPI';

  paymentDetails = {
    upiId: 'pratiksha@upi',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardHolder: 'Pratiksha M',
    bankName: 'State Bank of India (SBI)'
  };

  banks = [
    'State Bank of India (SBI)',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Canara Bank'
  ];

  errorMessage = '';
  successMessage = '';
  confirmedBookingId = '';
  confirmedInvoiceNumber = '';
  confirmedTransactionId = '';
  isSubmitting = false;

  constructor(
    private readonly reservationService: ReservationService,
    private readonly authService: AuthService,
    private readonly locationService: LocationService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    const userId = this.authService.getUserId();
    this.locationService.getUserProfile(userId).subscribe((profile) => {
      if (!profile) {
        return;
      }
      if (profile.profileId) {
        this.guestForm.guestProfileId = profile.profileId;
      }
      const fullName =
        profile.fullName ||
        [profile.firstName, profile.lastName].filter(Boolean).join(' ');
      if (fullName) {
        this.guestForm.guestName = fullName;
        this.paymentDetails.cardHolder = fullName;
      }
      if (profile.mobileNumber) {
        this.guestForm.phone = profile.mobileNumber;
      }
      if (profile.email) {
        this.guestForm.email = profile.email;
      }
      if (profile.serviceNumber) {
        this.guestForm.serviceId = profile.serviceNumber;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['room'] || changes['guests']) {
      this.step = 'details';
      this.guestForm.adults = this.guests || 1;
      this.guestForm.children = 0;
      this.errorMessage = '';
      this.successMessage = '';
      this.confirmedBookingId = '';
      this.confirmedInvoiceNumber = '';
      this.confirmedTransactionId = '';
      this.isSubmitting = false;
    }
  }

  get nights(): number {
    if (!this.checkInDate || !this.checkOutDate) {
      return 1;
    }
    const start = new Date(this.checkInDate + 'T00:00:00').getTime();
    const end = new Date(this.checkOutDate + 'T00:00:00').getTime();
    if (isNaN(start) || isNaN(end) || end <= start) {
      return 1;
    }
    return Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  }

  get totalAmount(): number {
    return (this.room?.pricePerNight || 0) * this.nights;
  }

  onClose(): void {
    if (!this.isSubmitting) {
      this.close.emit();
    }
  }

  proceedToPayment(): void {
    this.errorMessage = '';

    if (
      !this.guestForm.guestName.trim() ||
      !this.guestForm.serviceId.trim() ||
      !this.guestForm.phone.trim() ||
      !this.guestForm.email.trim()
    ) {
      this.errorMessage = 'Please fill in all required guest details.';
      return;
    }

    this.step = 'payment';
  }

  backToDetails(): void {
    if (!this.isSubmitting) {
      this.errorMessage = '';
      this.step = 'details';
    }
  }

  onPayAndConfirm(): void {
    if (!this.room || this.isSubmitting) {
      return;
    }

    this.errorMessage = '';

    if (this.selectedPaymentMethod === 'UPI' && !this.paymentDetails.upiId.trim().includes('@')) {
      this.errorMessage = 'Please enter a valid UPI ID (e.g. name@upi).';
      return;
    }

    if (this.selectedPaymentMethod === 'Credit / Debit Card') {
      const digits = this.paymentDetails.cardNumber.replace(/\s+/g, '');
      if (digits.length < 12 || !this.paymentDetails.cardExpiry.trim() || this.paymentDetails.cardCvv.trim().length < 3) {
        this.errorMessage = 'Please enter valid card number, expiry date, and CVV.';
        return;
      }
    }

    this.isSubmitting = true;

    this.reservationService
      .createReservation({
        roomId: this.room.id,
        roomNumericId: this.room.roomNumericId,
        locationId: this.room.locationId,
        roomTypeId: this.room.roomTypeId,
        categoryId: this.room.categoryId,
        roomTitle: this.room.title,
        branch: this.room.branch,
        area: this.room.area || this.room.state || '',
        checkIn: this.checkInDate,
        checkOut: this.checkOutDate,
        nights: this.nights,
        guests: (Number(this.guestForm.adults) || 1) + (Number(this.guestForm.children) || 0),
        adults: Number(this.guestForm.adults) || 1,
        children: Number(this.guestForm.children) || 0,
        pricePerNight: this.room.pricePerNight,
        totalAmount: this.totalAmount,
        guestProfileId: Number(this.guestForm.guestProfileId) || 1,
        userId: this.authService.getUserId(),
        guestName: this.guestForm.guestName.trim(),
        serviceId: this.guestForm.serviceId.trim(),
        phone: this.guestForm.phone.trim(),
        email: this.guestForm.email.trim(),
        paymentMethod: this.selectedPaymentMethod,
        specialRequests: this.guestForm.specialRequests.trim() || undefined,
        imageUrl: this.room.imageUrl
      })
      .subscribe({
        next: (res) => {
          this.isSubmitting = false;
          this.confirmedBookingId = res.bookingId;
          this.confirmedInvoiceNumber = res.invoiceNumber;
          this.confirmedTransactionId = res.transactionId;
          this.successMessage = res.message;
          this.step = 'success';
          this.booked.emit({ bookingId: res.bookingId, message: res.message });
        },
        error: (err) => {
          this.isSubmitting = false;
          this.errorMessage =
            err?.error?.message ||
            'Payment failed or could not be processed. Please try again.';
        }
      });
  }

  goToReservations(): void {
    this.close.emit();
    this.router.navigate(['/my-reservations']);
  }

  goToPayments(): void {
    this.close.emit();
    this.router.navigate(['/payments-invoices']);
  }
}
