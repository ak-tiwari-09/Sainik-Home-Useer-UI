import { Component } from '@angular/core';

export type BookingStatus = 'Confirmed' | 'Completed' | 'Cancelled';

export interface BookingHistoryRow {
  bookingId: string;
  roomDetails: string;
  checkIn: string;
  checkOut: string;
  amount: number;
  status: BookingStatus;
  monthsAgo: number;
}

@Component({
  selector: 'app-booking-history',
  templateUrl: './booking-history.component.html',
  styleUrls: ['./booking-history.component.scss']
})
export class BookingHistoryComponent {
  selectedRange: '3' | '6' | '12' | 'all' = '6';
  currentPage = 1;
  pageSize = 5;
  selectedBooking: BookingHistoryRow | null = null;

  bookings: BookingHistoryRow[] = [
    {
      bookingId: 'SNW-20261115',
      roomDetails: 'Deluxe Room – Bengaluru',
      checkIn: 'Nov 15, 2026',
      checkOut: 'Nov 17, 2026',
      amount: 3000,
      status: 'Confirmed',
      monthsAgo: 1
    },
    {
      bookingId: 'SNW-20261021',
      roomDetails: 'Executive Room – Hyderabad',
      checkIn: 'Nov 21, 2026',
      checkOut: 'Nov 22, 2026',
      amount: 4500,
      status: 'Completed',
      monthsAgo: 1
    },
    {
      bookingId: 'SNW-20261020',
      roomDetails: 'Standard Room – Bengaluru',
      checkIn: 'Oct 20, 2026',
      checkOut: 'Oct 22, 2026',
      amount: 2000,
      status: 'Cancelled',
      monthsAgo: 2
    },
    {
      bookingId: 'SNW-20260910',
      roomDetails: 'Deluxe Room – Chennai',
      checkIn: 'Sep 10, 2026',
      checkOut: 'Sep 12, 2026',
      amount: 3500,
      status: 'Confirmed',
      monthsAgo: 3
    },
    {
      bookingId: 'SNW-20260805',
      roomDetails: 'Family Room – Hyderabad',
      checkIn: 'Aug 05, 2026',
      checkOut: 'Aug 07, 2026',
      amount: 2200,
      status: 'Completed',
      monthsAgo: 4
    }
  ];

  get filteredBookings(): BookingHistoryRow[] {
    if (this.selectedRange === 'all') {
      return this.bookings;
    }
    const maxMonths = Number(this.selectedRange);
    return this.bookings.filter((b) => b.monthsAgo <= maxMonths);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredBookings.length / this.pageSize));
  }

  get pagedBookings(): BookingHistoryRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredBookings.slice(start, start + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get showingFrom(): number {
    return this.filteredBookings.length === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get showingTo(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredBookings.length);
  }

  onRangeChange(value: string): void {
    if (value === '3' || value === '6' || value === '12' || value === 'all') {
      this.selectedRange = value;
      this.currentPage = 1;
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  openViewModal(booking: BookingHistoryRow): void {
    this.selectedBooking = booking;
  }

  closeViewModal(): void {
    this.selectedBooking = null;
  }
}
