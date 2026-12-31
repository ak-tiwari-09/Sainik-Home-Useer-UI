import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../../core/auth.service';
import { ApiBookingItem, BookingDetailsApiResponse, ReservationService } from '../../../core/reservation.service';

export interface StatCard {
  value: string;
  label: string;
  theme: 'blue' | 'green' | 'indigo' | 'amber';
}

export interface ReservationRow {
  bookingId: string;
  location: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  amount: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  userName = '';

  statCards: StatCard[] = [
    { value: '0', label: 'Total Bookings', theme: 'blue' },
    { value: '0', label: 'Upcoming', theme: 'green' },
    { value: '0', label: 'Completed', theme: 'indigo' },
    { value: '250', label: 'Reward Points', theme: 'amber' }
  ];

  upcomingReservation = {
    numericBookingId: 1,
    branch: 'Bengaluru Branch',
    roomType: 'Deluxe Room',
    checkIn: 'Dec 05, 2026',
    checkOut: 'Dec 07, 2026',
    bookingId: 'BW20260045',
    status: 'Confirmed',
    imageUrl: 'assets/images/deluxe-room.jpg'
  };

  recentReservations: ReservationRow[] = [];
  selectedBookingDetails: BookingDetailsApiResponse | null = null;
  isLoadingDetails = false;

  constructor(
    private readonly reservationService: ReservationService,
    private readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userName = this.authService.getDisplayName();
    forkJoin({
      upcoming: this.reservationService.getUpcomingBookings(),
      completed: this.reservationService.getCompletedBookings()
    }).subscribe(({ upcoming, completed }) => {
      const total = upcoming.length + completed.length;

      this.statCards = [
        { value: String(total), label: 'Total Bookings', theme: 'blue' },
        { value: String(upcoming.length), label: 'Upcoming', theme: 'green' },
        { value: String(completed.length), label: 'Completed', theme: 'indigo' },
        { value: '250', label: 'Reward Points', theme: 'amber' }
      ];

      if (upcoming.length > 0) {
        const first = upcoming[0];
        this.upcomingReservation = {
          numericBookingId: first.bookingId,
          branch: first.guestName || 'Sainik Welfare Guest House',
          roomType: `${first.adults} Adults${first.children ? `, ${first.children} Children` : ''}`,
          checkIn: this.formatDate(first.checkInDateTime),
          checkOut: this.formatDate(first.checkOutDateTime),
          bookingId: first.bookingNumber || String(first.bookingId),
          status: first.bookingStatus || 'Confirmed',
          imageUrl: 'assets/images/deluxe-room.jpg'
        };

        this.reservationService.getBookingDetails(first.bookingId).subscribe((details) => {
          if (details) {
            this.upcomingReservation = {
              ...this.upcomingReservation,
              branch: details.branch || this.upcomingReservation.branch,
              roomType: details.roomType || this.upcomingReservation.roomType,
              checkIn: this.formatDate(details.checkInDateTime),
              checkOut: this.formatDate(details.checkOutDateTime),
              bookingId: details.bookingNumber || this.upcomingReservation.bookingId,
              status: details.bookingStatus || this.upcomingReservation.status
            };
          }
        });
      }

      const combined = [...upcoming, ...completed];
      this.recentReservations = combined.map((b) => this.mapApiBookingToRow(b));

      if (combined.length > 0) {
        forkJoin(
          combined.map((b) => this.reservationService.getBookingDetails(b.bookingId))
        ).subscribe((detailsList) => {
          this.recentReservations = combined.map((b, idx) => {
            const d = detailsList[idx];
            const row = this.mapApiBookingToRow(b);
            if (d) {
              row.location = d.branch || row.location;
              row.roomType = d.roomType || row.roomType;
            }
            return row;
          });
        });
      }
    });
  }

  openBookingDetails(bookingId: number): void {
    this.isLoadingDetails = true;
    this.reservationService.getBookingDetails(bookingId).subscribe((details) => {
      this.isLoadingDetails = false;
      if (details) {
        this.selectedBookingDetails = details;
      } else {
        this.selectedBookingDetails = {
          bookingId,
          bookingNumber: this.upcomingReservation.bookingId,
          roomType: this.upcomingReservation.roomType,
          branch: this.upcomingReservation.branch,
          checkInDateTime: this.upcomingReservation.checkIn,
          checkOutDateTime: this.upcomingReservation.checkOut,
          nights: 2,
          guests: 1,
          totalAmount: 4480,
          bookingStatus: this.upcomingReservation.status
        };
      }
    });
  }

  closeBookingDetails(): void {
    this.selectedBookingDetails = null;
  }

  private mapApiBookingToRow(b: ApiBookingItem): ReservationRow {
    return {
      bookingId: b.bookingNumber || String(b.bookingId),
      location: 'Sainik Welfare Guest House',
      roomType: `${b.adults} Adults${b.children ? `, ${b.children} Children` : ''}`,
      checkIn: this.formatDate(b.checkInDateTime),
      checkOut: this.formatDate(b.checkOutDateTime),
      amount: `₹${(b.totalAmount || 0).toLocaleString('en-IN')}`,
      status: this.normalizeStatus(b.bookingStatus)
    };
  }

  private normalizeStatus(raw: string): 'Confirmed' | 'Completed' | 'Cancelled' {
    const s = (raw || '').toLowerCase();
    if (s.includes('cancel')) {
      return 'Cancelled';
    }
    if (s.includes('check') || s.includes('complete')) {
      return 'Completed';
    }
    return 'Confirmed';
  }

  private formatDate(iso: string): string {
    if (!iso) {
      return '';
    }
    const d = new Date(iso);
    if (isNaN(d.getTime())) {
      return iso;
    }
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });
  }
}
