
import { Component } from '@angular/core';

@Component({
  selector: 'app-reports-analytics',
  templateUrl: './reports-analytics.component.html',
  styleUrls: ['./reports-analytics.component.scss']
})
export class ReportsAnalyticsComponent {

  startDate = '2026-11-01';
  endDate = '2026-11-30';

  summaryCards = [
    {
      title: 'Total Bookings',
      value: '350',
      icon: 'hotel',
      change: '12%',
      color: 'blue'
    },
    {
      title: 'Total Revenue',
      value: '₹ 1,10,000',
      icon: 'currency_rupee',
      change: '8%',
      color: 'green'
    },
    {
      title: 'Total Customers',
      value: '250',
      icon: 'groups',
      change: '15%',
      color: 'orange'
    },
    {
      title: 'Occupancy Rate',
      value: '78%',
      icon: 'bar_chart',
      change: '5%',
      color: 'purple'
    }
  ];

  quickReports = [
    {
      title: 'Booking Report',
      description: 'Bookings & Trends',
      icon: 'calendar_month',
      route: '/admin/reservations',
      color: 'blue'
    },
    {
      title: 'Revenue Report',
      description: 'Income Analysis',
      icon: 'currency_rupee',
      route: '/admin/payments',
      color: 'green'
    },
    {
      title: 'Customer Report',
      description: 'Customer Details',
      icon: 'groups',
      route: '/admin/customers',
      color: 'orange'
    },
    {
      title: 'Room Utilization',
      description: 'Room Performance',
      icon: 'hotel',
      route: '/admin/room-management',
      color: 'purple'
    }
  ];

  exportReport(): void {
    const reportData = [
      ['Report', 'Value'],
      ['Total Bookings', '350'],
      ['Total Revenue', '110000'],
      ['Total Customers', '250'],
      ['Occupancy Rate', '78%'],
      ['Start Date', this.startDate],
      ['End Date', this.endDate]
    ];

    const csvContent = reportData
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'sainik-welfare-report.csv';
    link.click();

    window.URL.revokeObjectURL(url);
  }

}
