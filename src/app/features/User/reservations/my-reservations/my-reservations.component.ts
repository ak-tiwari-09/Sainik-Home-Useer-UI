import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../../../core/reservation.service';

export type ReservationTab = 'upcoming' | 'past' | 'cancelled';
export type ReservationStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface ReservationItem {
  bookingId: string;
  roomTitle: string;
  branch: string;
  dateRange: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  totalAmount: number;
  status: ReservationStatus;
  tab: ReservationTab;
  imageUrl: string;
}

@Component({
  selector: 'app-my-reservations',
  templateUrl: './my-reservations.component.html',
  styleUrls: ['./my-reservations.component.scss']
})
export class MyReservationsComponent implements OnInit {
  activeTab: ReservationTab = 'upcoming';
  currentPage = 1;
  pageSize = 2;
  toastMessage = '';
  selectedReservation: ReservationItem | null = null;
  bookingToCancel: ReservationItem | null = null;

  reservations: ReservationItem[] = [
    {
      bookingId: 'SNW-20261115',
      roomTitle: 'Deluxe Room',
      branch: 'Bengaluru Branch',
      dateRange: '15 Nov 2026 – 17 Nov 2026',
      nights: 2,
      guests: 2,
      pricePerNight: 3000,
      totalAmount: 6000,
      status: 'Upcoming',
      tab: 'upcoming',
      imageUrl: 'assets/images/room-standard.svg'
    },
    {
      bookingId: 'SNW-20261101',
      roomTitle: 'Executive Room',
      branch: 'Hyderabad Branch',
      dateRange: '01 Dec 2026 – 03 Dec 2026',
      nights: 2,
      guests: 1,
      pricePerNight: 4500,
      totalAmount: 9000,
      status: 'Completed',
      tab: 'upcoming',
      imageUrl: 'assets/images/room-executive.svg'
    },
    {
      bookingId: 'SNW-20261018',
      roomTitle: 'Standard Room',
      branch: 'Delhi Branch',
      dateRange: '18 Oct 2026 – 20 Oct 2026',
      nights: 2,
      guests: 2,
      pricePerNight: 2000,
      totalAmount: 4000,
      status: 'Completed',
      tab: 'past',
      imageUrl: 'assets/images/room-standard.svg'
    },
    {
      bookingId: 'SNW-20260924',
      roomTitle: 'Deluxe Room',
      branch: 'Mumbai Branch',
      dateRange: '24 Sep 2026 – 27 Sep 2026',
      nights: 3,
      guests: 2,
      pricePerNight: 3500,
      totalAmount: 10500,
      status: 'Completed',
      tab: 'past',
      imageUrl: 'assets/images/room-deluxe.svg'
    },
    {
      bookingId: 'SNW-20260812',
      roomTitle: 'Executive Room',
      branch: 'Bengaluru Branch',
      dateRange: '12 Aug 2026 – 14 Aug 2026',
      nights: 2,
      guests: 1,
      pricePerNight: 4500,
      totalAmount: 9000,
      status: 'Completed',
      tab: 'past',
      imageUrl: 'assets/images/room-executive.svg'
    },
    {
      bookingId: 'SNW-20261005',
      roomTitle: 'Standard Room',
      branch: 'Chennai Branch',
      dateRange: '05 Oct 2026 – 07 Oct 2026',
      nights: 2,
      guests: 2,
      pricePerNight: 2000,
      totalAmount: 4000,
      status: 'Cancelled',
      tab: 'cancelled',
      imageUrl: 'assets/images/room-standard.svg'
    }
  ];

  constructor(
    private router: Router,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    const created = this.reservationService.getCreatedReservations();
    if (created.length > 0) {
      const existingIds = new Set(this.reservations.map((r) => r.bookingId));
      const newOnes = created.filter((r) => !existingIds.has(r.bookingId));
      if (newOnes.length > 0) {
        this.reservations = [...newOnes, ...this.reservations];
      }
    }
  }

  get upcomingCount(): number {
    return this.reservations.filter((r) => r.tab === 'upcoming').length;
  }

  get pastCount(): number {
    return this.reservations.filter((r) => r.tab === 'past').length;
  }

  get cancelledCount(): number {
    return this.reservations.filter((r) => r.tab === 'cancelled').length;
  }

  get filteredReservations(): ReservationItem[] {
    return this.reservations.filter((r) => r.tab === this.activeTab);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredReservations.length / this.pageSize));
  }

  get pagedReservations(): ReservationItem[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredReservations.slice(start, start + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get showingFrom(): number {
    if (this.filteredReservations.length === 0) {
      return 0;
    }
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get showingTo(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredReservations.length);
  }

  selectTab(tab: ReservationTab): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.toastMessage = '';
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  viewDetails(item: ReservationItem): void {
    this.selectedReservation = item;
  }

  closeDetails(): void {
    this.selectedReservation = null;
  }

  addToCalendar(item: ReservationItem): void {
    this.toastMessage = `Added ${item.roomTitle} (${item.dateRange}) at ${item.branch} to your calendar.`;
  }

  viewInvoice(): void {
    this.router.navigate(['/payments-invoices']);
  }

  cancelBooking(item: ReservationItem): void {
    this.selectedReservation = null;
    this.bookingToCancel = item;
  }

  closeCancelModal(): void {
    this.bookingToCancel = null;
  }

  onBookingCancelled(event: { reservation: ReservationItem; message: string }): void {
    this.toastMessage = event.message;
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }
}
