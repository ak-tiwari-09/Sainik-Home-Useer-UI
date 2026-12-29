
import { Component } from '@angular/core';

interface Reservation {
  id: string;
  customerName: string;
  location: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  status: string;
  payment: string;
}

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.scss']
})
export class ReservationsComponent {

  searchText = '';
  selectedStatus = 'All Status';
  selectedDate = '';

  currentPage = 1;
  pageSize = 5;

  reservations: Reservation[] = [
    {
      id: 'SWB-1001',
      customerName: 'Rohit Sharma',
      location: 'Delhi',
      roomType: 'Deluxe Room',
      checkIn: '2026-12-20',
      checkOut: '2026-12-22',
      status: 'Confirmed',
      payment: 'Paid'
    },
    {
      id: 'SWB-1002',
      customerName: 'Priya Singh',
      location: 'Jaipur',
      roomType: 'Premium Room',
      checkIn: '2026-12-21',
      checkOut: '2026-12-23',
      status: 'Pending',
      payment: 'Pending'
    },
    {
      id: 'SWB-1003',
      customerName: 'Amit Kumar',
      location: 'Bangalore',
      roomType: 'Standard Room',
      checkIn: '2026-12-22',
      checkOut: '2026-12-24',
      status: 'Confirmed',
      payment: 'Paid'
    },
    {
      id: 'SWB-1004',
      customerName: 'Neha Verma',
      location: 'Mumbai',
      roomType: 'Deluxe Room',
      checkIn: '2026-12-23',
      checkOut: '2026-12-25',
      status: 'Cancelled',
      payment: 'Refunded'
    },
    {
      id: 'SWB-1005',
      customerName: 'Suresh Patel',
      location: 'Delhi',
      roomType: 'Standard Room',
      checkIn: '2026-12-24',
      checkOut: '2026-12-26',
      status: 'Confirmed',
      payment: 'Paid'
    },
    {
      id: 'SWB-1006',
      customerName: 'Kiran Rao',
      location: 'Bangalore',
      roomType: 'Premium Room',
      checkIn: '2026-12-25',
      checkOut: '2026-12-27',
      status: 'Pending',
      payment: 'Pending'
    }
  ];

  get filteredReservations(): Reservation[] {
    return this.reservations.filter(item => {
      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        item.id.toLowerCase().includes(search) ||
        item.customerName.toLowerCase().includes(search) ||
        item.location.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All Status' ||
        item.status === this.selectedStatus;

      const matchesDate =
        !this.selectedDate || item.checkIn === this.selectedDate;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }

  get paginatedReservations(): Reservation[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredReservations.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredReservations.length / this.pageSize));
  }

  get totalReservations(): number {
    return 1250;
  }

  get confirmedCount(): number {
    return 980;
  }

  get pendingCount(): number {
    return 120;
  }

  get cancelledCount(): number {
    return 150;
  }

  onSearch(value: string): void {
    this.searchText = value;
    this.currentPage = 1;
  }

  onStatusChange(value: string): void {
    this.selectedStatus = value;
    this.currentPage = 1;
  }

  onDateChange(value: string): void {
    this.selectedDate = value;
    this.currentPage = 1;
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  viewReservation(item: Reservation): void {
    alert(
      'Booking ID: ' + item.id +
      '\nCustomer: ' + item.customerName +
      '\nLocation: ' + item.location +
      '\nRoom: ' + item.roomType +
      '\nStatus: ' + item.status
    );
  }

  editReservation(item: Reservation): void {
    alert('Edit reservation: ' + item.id);
  }

  deleteReservation(item: Reservation): void {
    if (confirm('Are you sure you want to delete ' + item.id + '?')) {
      this.reservations = this.reservations.filter(
        reservation => reservation.id !== item.id
      );

      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages;
      }
    }
  }

  newBooking(): void {
    alert('New Booking form will be created in the next step.');
  }
}
