
import { Component, OnInit } from '@angular/core';

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  priority: string;
  status: string;
  category: string;
}

@Component({
  selector: 'app-support-enquiry',
  templateUrl: './support-enquiry.component.html',
  styleUrls: ['./support-enquiry.component.scss']
})
export class SupportEnquiryComponent implements OnInit {

  searchText = '';
  selectedStatus = 'All Status';
  selectedPriority = 'All Priorities';

  currentPage = 1;
  pageSize = 5;

  selectedEnquiry: Enquiry | null = null;
  replyText = '';

  enquiries: Enquiry[] = [
    {
      id: 'ENQ-1001',
      name: 'Rohit Sharma',
      email: 'rohit.sharma@email.com',
      phone: '+91 98765 43210',
      subject: 'Booking Confirmation Issue',
      message: 'I have completed my room booking but have not received the confirmation message. Please check my booking.',
      date: 'Nov 20, 2025',
      priority: 'High',
      status: 'Open',
      category: 'Booking'
    },
    {
      id: 'ENQ-1002',
      name: 'Priya Singh',
      email: 'priya.singh@email.com',
      phone: '+91 98765 32109',
      subject: 'Payment Not Updated',
      message: 'My payment was successful, but the payment status is still showing pending.',
      date: 'Nov 19, 2025',
      priority: 'High',
      status: 'In Progress',
      category: 'Payment'
    },
    {
      id: 'ENQ-1003',
      name: 'Amit Kumar',
      email: 'amit.kumar@email.com',
      phone: '+91 98765 21098',
      subject: 'Room Availability',
      message: 'I would like to know about room availability at the Mumbai location.',
      date: 'Nov 18, 2025',
      priority: 'Medium',
      status: 'Resolved',
      category: 'Room Enquiry'
    },
    {
      id: 'ENQ-1004',
      name: 'Neha Verma',
      email: 'neha.verma@email.com',
      phone: '+91 65432 10987',
      subject: 'Unable to Cancel Booking',
      message: 'I am unable to cancel my reservation. Please help me with the cancellation process.',
      date: 'Nov 17, 2025',
      priority: 'High',
      status: 'Open',
      category: 'Cancellation'
    },
    {
      id: 'ENQ-1005',
      name: 'Suresh Patel',
      email: 'suresh.patel@email.com',
      phone: '+91 54321 09876',
      subject: 'Account Login Problem',
      message: 'I am unable to log in to my account. Please help me reset my password.',
      date: 'Nov 16, 2025',
      priority: 'Low',
      status: 'In Progress',
      category: 'Technical'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  get filteredEnquiries(): Enquiry[] {
    return this.enquiries.filter(item => {

      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        item.id.toLowerCase().includes(search) ||
        item.name.toLowerCase().includes(search) ||
        item.subject.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All Status' ||
        item.status === this.selectedStatus;

      const matchesPriority =
        this.selectedPriority === 'All Priorities' ||
        item.priority === this.selectedPriority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  get totalEnquiries(): number {
    return this.enquiries.length;
  }

  get openEnquiries(): number {
    return this.enquiries.filter(x => x.status === 'Open').length;
  }

  get inProgressEnquiries(): number {
    return this.enquiries.filter(x => x.status === 'In Progress').length;
  }

  get resolvedEnquiries(): number {
    return this.enquiries.filter(x => x.status === 'Resolved').length;
  }

  get totalPages(): number {
    return Math.ceil(this.filteredEnquiries.length / this.pageSize);
  }

  get paginatedEnquiries(): Enquiry[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredEnquiries.slice(start, start + this.pageSize);
  }

  get startRecord(): number {
    return this.filteredEnquiries.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endRecord(): number {
    return Math.min(
      this.currentPage * this.pageSize,
      this.filteredEnquiries.length
    );
  }

  onSearchChange(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value;
    this.currentPage = 1;
  }

  onStatusChange(event: Event): void {
    this.selectedStatus = (event.target as HTMLSelectElement).value;
    this.currentPage = 1;
  }

  onPriorityChange(event: Event): void {
    this.selectedPriority = (event.target as HTMLSelectElement).value;
    this.currentPage = 1;
  }

  viewEnquiry(item: Enquiry): void {
    this.selectedEnquiry = item;
    this.replyText = '';
  }

  closeDetails(): void {
    this.selectedEnquiry = null;
    this.replyText = '';
  }

  updateStatus(status: string): void {
    if (this.selectedEnquiry) {
      this.selectedEnquiry.status = status;
    }
  }

  sendReply(): void {
    if (!this.replyText.trim() || !this.selectedEnquiry) {
      return;
    }

    // Connect your reply API here.
    alert('Reply submitted successfully!');

    this.replyText = '';
    this.selectedEnquiry.status = 'In Progress';
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  resetFilters(): void {
    this.searchText = '';
    this.selectedStatus = 'All Status';
    this.selectedPriority = 'All Priorities';
    this.currentPage = 1;
  }
}
