
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  // SUMMARY CARDS
  summaryCards = [
    {
      title: 'Total Reservations',
      value: '1,250',
      icon: 'calendar_month',
      color: 'blue'
    },
    {
      title: 'Pending Reservations',
      value: '120',
      icon: 'schedule',
      color: 'orange'
    },
    {
      title: 'Confirmed Reservations',
      value: '980',
      icon: 'check_circle',
      color: 'green'
    },
    {
      title: 'Available Rooms',
      value: '85',
      icon: 'hotel',
      color: 'purple'
    }
  ];

  // RECENT RESERVATIONS
  reservations = [
    {
      name: 'Rohit Sharma',
      location: 'Delhi',
      roomType: 'Deluxe Room',
      date: '20 Dec 2026',
      status: 'Confirmed',
      avatar: 'RS'
    },
    {
      name: 'Priya Singh',
      location: 'Jaipur',
      roomType: 'Standard Room',
      date: '21 Dec 2026',
      status: 'Pending',
      avatar: 'PS'
    },
    {
      name: 'Amit Kumar',
      location: 'Bangalore',
      roomType: 'Deluxe Room',
      date: '22 Dec 2026',
      status: 'Confirmed',
      avatar: 'AK'
    },
    {
      name: 'Neha Verma',
      location: 'Mumbai',
      roomType: 'Standard Room',
      date: '23 Dec 2026',
      status: 'Cancelled',
      avatar: 'NV'
    }
  ];

  // BOOKING STATUS
  totalBookings = 1250;

  bookingStatuses = [
    {
      name: 'Confirmed',
      percentage: 65,
      color: 'green'
    },
    {
      name: 'Pending',
      percentage: 20,
      color: 'blue'
    },
    {
      name: 'Cancelled',
      percentage: 15,
      color: 'orange'
    }
  ];

}
