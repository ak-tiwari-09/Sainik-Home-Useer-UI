
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  summaryCards = [
    {
      title: 'Total Reservations',
      value: '1,250',
      icon: 'calendar_month',
      change: '12%',
      direction: 'up',
      color: 'blue'
    },
    {
      title: 'Total Locations',
      value: '12',
      icon: 'location_on',
      change: '0%',
      direction: 'up',
      color: 'green'
    },
    {
      title: 'Total Rooms',
      value: '350',
      icon: 'hotel',
      change: '5%',
      direction: 'up',
      color: 'purple'
    },
    {
      title: 'Occupancy Rate',
      value: '78%',
      icon: 'pie_chart',
      change: '8%',
      direction: 'up',
      color: 'orange'
    },
    {
      title: 'Total Revenue',
      value: '₹8.5L',
      icon: 'currency_rupee',
      change: '15%',
      direction: 'up',
      color: 'teal'
    },
    {
      title: 'Pending Payments',
      value: '24',
      icon: 'account_balance_wallet',
      change: '3%',
      direction: 'down',
      color: 'pink'
    }
  ];

  reservations = [
    {
      name: 'Rohit Sharma',
      location: 'Delhi',
      date: 'Nov 20, 2025',
      status: 'Confirmed',
      avatar: 'RS'
    },
    {
      name: 'Priya Singh',
      location: 'Jaipur',
      date: 'Nov 19, 2025',
      status: 'Pending',
      avatar: 'PS'
    },
    {
      name: 'Amit Kumar',
      location: 'Bangalore',
      date: 'Nov 18, 2025',
      status: 'Confirmed',
      avatar: 'AK'
    },
    {
      name: 'Neha Verma',
      location: 'Mumbai',
      date: 'Nov 17, 2025',
      status: 'Cancelled',
      avatar: 'NV'
    }
  ];

  payments = [
    { amount: '₹5,000', method: 'UPI', date: 'Nov 20, 2025', status: 'Success' },
    { amount: '₹7,500', method: 'Card', date: 'Nov 19, 2025', status: 'Success' },
    { amount: '₹3,200', method: 'Net Banking', date: 'Nov 18, 2025', status: 'Success' },
    { amount: '₹6,000', method: 'UPI', date: 'Nov 17, 2025', status: 'Pending' }
  ];

  locations = [
    { name: 'Delhi', percentage: 85, color: 'blue' },
    { name: 'Jaipur', percentage: 78, color: 'orange' },
    { name: 'Bangalore', percentage: 72, color: 'green' },
    { name: 'Mumbai', percentage: 80, color: 'purple' }
  ];

}
