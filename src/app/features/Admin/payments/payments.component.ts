
import { Component } from '@angular/core';

interface Payment {
  transactionId: string;
  customerName: string;
  amount: string;
  method: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent {

  searchText = '';
  selectedStatus = 'All Status';
  selectedMethod = 'All Methods';

  payments: Payment[] = [
    {
      transactionId: 'TXN-1001',
      customerName: 'Rohit Sharma',
      amount: '₹2,000',
      method: 'Card',
      date: 'Nov 20, 2025',
      status: 'Successful'
    },
    {
      transactionId: 'TXN-1002',
      customerName: 'Priya Singh',
      amount: '₹3,500',
      method: 'UPI',
      date: 'Nov 19, 2025',
      status: 'Pending'
    },
    {
      transactionId: 'TXN-1003',
      customerName: 'Amit Kumar',
      amount: '₹1,500',
      method: 'Net Banking',
      date: 'Nov 18, 2025',
      status: 'Successful'
    },
    {
      transactionId: 'TXN-1004',
      customerName: 'Neha Verma',
      amount: '₹4,000',
      method: 'Wallet',
      date: 'Nov 17, 2025',
      status: 'Refunded'
    },
    {
      transactionId: 'TXN-1005',
      customerName: 'Suresh Patel',
      amount: '₹2,500',
      method: 'Card',
      date: 'Nov 16, 2025',
      status: 'Successful'
    }
  ];

  get filteredPayments(): Payment[] {
    return this.payments.filter(payment => {
      const search = this.searchText.toLowerCase();

      const matchesSearch =
        payment.transactionId.toLowerCase().includes(search) ||
        payment.customerName.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All Status' ||
        payment.status === this.selectedStatus;

      const matchesMethod =
        this.selectedMethod === 'All Methods' ||
        payment.method === this.selectedMethod;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }

  get totalPayments(): number {
    return 125000;
  }

  get successfulPayments(): number {
    return 110000;
  }

  get pendingPayments(): number {
    return 10000;
  }

  get refundedPayments(): number {
    return 5000;
  }

  getPaymentIcon(method: string): string {
    switch (method) {
      case 'Card':
        return 'credit_card';
      case 'UPI':
        return 'account_balance_wallet';
      case 'Net Banking':
        return 'account_balance';
      case 'Wallet':
        return 'wallet';
      default:
        return 'payments';
    }
  }

  viewPayment(payment: Payment): void {
    alert('Transaction Details: ' + payment.transactionId);
  }

  applyFilter(): void {
    // The table updates automatically using filteredPayments.
  }
}
