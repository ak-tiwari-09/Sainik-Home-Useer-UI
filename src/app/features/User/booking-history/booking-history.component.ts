import { Component, OnInit } from '@angular/core';
import { ApiBookingItem, ReservationService } from '../../../core/reservation.service';

export type BookingStatus = 'Confirmed' | 'Completed' | 'Cancelled' | 'Pending Payment' | 'Checked Out' | string;

export interface BookingHistoryRow {
  numericBookingId?: number;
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
export class BookingHistoryComponent implements OnInit {
  selectedRange: '3' | '6' | '12' | 'all' = '6';
  currentPage = 1;
  pageSize = 5;
  selectedBooking: BookingHistoryRow | null = null;
  isLoading = false;

  bookings: BookingHistoryRow[] = [];

  constructor(private readonly reservationService: ReservationService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  private loadBookings(): void {
    this.isLoading = true;
    this.reservationService.getGuestBookings(1).subscribe({
      next: (items) => {
        this.bookings = items.map((item) => this.mapApiBookingToRow(item));
        this.isLoading = false;
      },
      error: () => {
        this.bookings = [];
        this.isLoading = false;
      }
    });
  }

  private mapApiBookingToRow(item: ApiBookingItem): BookingHistoryRow {
    const guestSummary = `${item.adults} Adult${item.adults === 1 ? '' : 's'}${
      item.children ? `, ${item.children} Child${item.children === 1 ? '' : 'ren'}` : ''
    }`;
    const roomDetails = item.guestName ? `${item.guestName} – ${guestSummary}` : guestSummary;

    return {
      numericBookingId: item.bookingId,
      bookingId: item.bookingNumber || String(item.bookingId),
      roomDetails,
      checkIn: this.formatDate(item.checkInDateTime),
      checkOut: this.formatDate(item.checkOutDateTime),
      amount: item.totalAmount ?? 0,
      status: item.bookingStatus || 'Confirmed',
      monthsAgo: this.calculateMonthsAgo(item.checkInDateTime)
    };
  }

  private formatDate(value: string): string {
    if (!value) return '-';
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });
  }

  private calculateMonthsAgo(value: string): number {
    if (!value) return 0;
    const d = new Date(value);
    if (isNaN(d.getTime())) return 0;
    const now = new Date();
    const diffMonths = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
    return Math.max(0, diffMonths);
  }

  getStatusClass(status: string): string {
    const normalized = (status || '').toLowerCase();
    if (normalized.includes('cancel')) return 'status-cancelled';
    if (normalized.includes('pending')) return 'status-pending';
    if (normalized.includes('checked out') || normalized.includes('completed')) return 'status-completed';
    return 'status-confirmed';
  }

  getStatusIcon(status: string): string {
    const normalized = (status || '').toLowerCase();
    if (normalized.includes('cancel')) return 'close';
    if (normalized.includes('pending')) return 'schedule';
    return 'check';
  }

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
