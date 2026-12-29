import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../../../core/reservation.service';

export type PaymentMethodType = 'upi' | 'visa' | 'netbanking' | 'wallet' | 'mastercard';

export interface PaymentTransaction {
  date: string;
  bookingId: string;
  roomDetails: string;
  amount: number;
  methodLabel: string;
  methodType: PaymentMethodType;
  status: 'Paid' | 'Pending';
  monthsAgo: number;
  invoiceNumber: string;
}

@Component({
  selector: 'app-payment-invoices',
  templateUrl: './payment-invoices.component.html',
  styleUrls: ['./payment-invoices.component.scss']
})
export class PaymentInvoicesComponent implements OnInit {
  selectedRange: '3' | '6' | '12' | 'all' = '6';
  currentPage = 1;
  pageSize = 5;
  toastMessage = '';
  selectedTransaction: PaymentTransaction | null = null;

  constructor(private readonly reservationService: ReservationService) {}

  ngOnInit(): void {
    const created = this.reservationService.getCreatedPayments();
    if (created.length > 0) {
      const existingIds = new Set(this.transactions.map((t) => t.bookingId));
      const newOnes = created.filter((t) => !existingIds.has(t.bookingId));
      if (newOnes.length > 0) {
        this.transactions = [...newOnes, ...this.transactions];
      }
    }
  }

  transactions: PaymentTransaction[] = [
    {
      date: '15 Nov 2026',
      bookingId: 'SNW-20261115',
      roomDetails: 'Deluxe Room – Bengaluru',
      amount: 3000,
      methodLabel: 'UPI',
      methodType: 'upi',
      status: 'Paid',
      monthsAgo: 1,
      invoiceNumber: 'INV-2026-1115'
    },
    {
      date: '01 Dec 2026',
      bookingId: 'SNW-20261201',
      roomDetails: 'Executive Room – Hyderabad',
      amount: 4500,
      methodLabel: 'Card',
      methodType: 'visa',
      status: 'Paid',
      monthsAgo: 1,
      invoiceNumber: 'INV-2026-1201'
    },
    {
      date: '20 Oct 2026',
      bookingId: 'SNW-20261020',
      roomDetails: 'Standard Room – Bengaluru',
      amount: 2000,
      methodLabel: 'Net Banking',
      methodType: 'netbanking',
      status: 'Paid',
      monthsAgo: 2,
      invoiceNumber: 'INV-2026-1020'
    },
    {
      date: '10 Sep 2026',
      bookingId: 'SNW-20260910',
      roomDetails: 'Deluxe Room – Chennai',
      amount: 3500,
      methodLabel: 'Wallet',
      methodType: 'wallet',
      status: 'Paid',
      monthsAgo: 3,
      invoiceNumber: 'INV-2026-0910'
    },
    {
      date: '05 Aug 2026',
      bookingId: 'SNW-20260805',
      roomDetails: 'Family Room – Hyderabad',
      amount: 2200,
      methodLabel: 'Card',
      methodType: 'mastercard',
      status: 'Paid',
      monthsAgo: 4,
      invoiceNumber: 'INV-2026-0805'
    }
  ];

  get totalPaymentsAmount(): number {
    return this.filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  }

  get successfulCount(): number {
    return this.filteredTransactions.filter((t) => t.status === 'Paid').length;
  }

  get pendingCount(): number {
    return this.filteredTransactions.filter((t) => t.status === 'Pending').length;
  }

  get totalInvoicesCount(): number {
    return this.filteredTransactions.length;
  }

  get filteredTransactions(): PaymentTransaction[] {
    if (this.selectedRange === 'all') {
      return this.transactions;
    }
    const maxMonths = Number(this.selectedRange);
    return this.transactions.filter((t) => t.monthsAgo <= maxMonths);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredTransactions.length / this.pageSize));
  }

  get pagedTransactions(): PaymentTransaction[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredTransactions.slice(start, start + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get showingFrom(): number {
    return this.filteredTransactions.length === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get showingTo(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredTransactions.length);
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

  downloadInvoice(tx: PaymentTransaction): void {
    const receipt = [
      'SAINIK WELFARE ROOM RESERVATION - TAX INVOICE',
      '==============================================',
      `Invoice No   : ${tx.invoiceNumber}`,
      `Booking ID   : ${tx.bookingId}`,
      `Payment Date : ${tx.date}`,
      `Room Details : ${tx.roomDetails}`,
      `Method       : ${tx.methodLabel}`,
      `Amount Paid  : INR ${tx.amount}`,
      `Status       : ${tx.status}`
    ].join('\n');

    const blob = new Blob([receipt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${tx.invoiceNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);

    this.toastMessage = `Downloaded invoice ${tx.invoiceNumber} for ${tx.bookingId}.`;
  }

  viewTransaction(tx: PaymentTransaction): void {
    this.selectedTransaction = tx;
  }

  closeModal(): void {
    this.selectedTransaction = null;
  }
}
