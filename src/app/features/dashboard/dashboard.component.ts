import { Component } from '@angular/core';

export interface StatCard {
  value: string;
  label: string;
  theme: 'blue' | 'green' | 'indigo' | 'amber';
}

export interface ReservationRow {
  bookingId: string;
  location: string;
  roomType: string;
  dateRange: string;
  amount: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  userName = 'Rahul';

  statCards: StatCard[] = [
    { value: '12', label: 'Total Bookings', theme: 'blue' },
    { value: '1', label: 'Upcoming', theme: 'green' },
    { value: '10', label: 'Completed', theme: 'indigo' },
    { value: '250', label: 'Reward Points', theme: 'amber' }
  ];

  upcomingReservation = {
    branch: 'Bengaluru Branch',
    roomType: 'Deluxe Room',
    checkIn: 'Dec 05, 2026',
    checkOut: 'Dec 07, 2026',
    bookingId: 'BW20260045',
    status: 'Confirmed',
    imageUrl: 'assets/images/deluxe-room.jpg'
  };

  recentReservations: ReservationRow[] = [
    {
      bookingId: 'BW20260045',
      location: 'Bengaluru',
      roomType: 'Deluxe Room',
      dateRange: 'Dec 05 - 07, 2026',
      amount: '₹4,500',
      status: 'Confirmed'
    },
    {
      bookingId: 'BW20260044',
      location: 'Delhi',
      roomType: 'Standard Room',
      dateRange: 'Nov 20 - 22, 2026',
      amount: '₹3,000',
      status: 'Completed'
    },
    {
      bookingId: 'BW20260043',
      location: 'Mumbai',
      roomType: 'Premium Room',
      dateRange: 'Nov 15 - 17, 2026',
      amount: '₹5,500',
      status: 'Completed'
    },
    {
      bookingId: 'BW20260042',
      location: 'Chennai',
      roomType: 'Standard Room',
      dateRange: 'Nov 10 - 12, 2026',
      amount: '₹3,000',
      status: 'Cancelled'
    },
    {
      bookingId: 'BW20260041',
      location: 'Bengaluru',
      roomType: 'Deluxe Room',
      dateRange: 'Nov 05 - 07, 2026',
      amount: '₹4,500',
      status: 'Confirmed'
    }
  ];
}
