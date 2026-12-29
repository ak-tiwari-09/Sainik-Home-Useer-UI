
import { Component } from '@angular/core';

interface Invoice {
  invoiceNo: string;
  customerName: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: string;
}

@Component({
  selector: 'app-invoice-billing',
  templateUrl: './invoice-billing.component.html',
  styleUrls: ['./invoice-billing.component.scss']
})
export class InvoiceBillingComponent {
  Math = Math;
  searchText = '';
  selectedStatus = 'All Status';

  currentPage = 1;
  pageSize = 5;

  invoices: Invoice[] = [
    {
      invoiceNo: 'INV-00125',
      customerName: 'Rohit Sharma',
      amount: 5000,
      issueDate: 'Nov 20, 2025',
      dueDate: 'Nov 30, 2025',
      status: 'Paid'
    },
    {
      invoiceNo: 'INV-00124',
      customerName: 'Priya Singh',
      amount: 3500,
      issueDate: 'Nov 18, 2025',
      dueDate: 'Nov 28, 2025',
      status: 'Pending'
    },
    {
      invoiceNo: 'INV-00123',
      customerName: 'Amit Kumar',
      amount: 7000,
      issueDate: 'Nov 15, 2025',
      dueDate: 'Nov 25, 2025',
      status: 'Paid'
    },
    {
      invoiceNo: 'INV-00122',
      customerName: 'Neha Verma',
      amount: 4500,
      issueDate: 'Nov 12, 2025',
      dueDate: 'Nov 22, 2025',
      status: 'Paid'
    },
    {
      invoiceNo: 'INV-00121',
      customerName: 'Suresh Patel',
      amount: 6000,
      issueDate: 'Nov 10, 2025',
      dueDate: 'Nov 20, 2025',
      status: 'Pending'
    }
  ];

  get filteredInvoices(): Invoice[] {
    return this.invoices.filter(invoice => {
      const search = this.searchText.toLowerCase();

      const matchesSearch =
        invoice.invoiceNo.toLowerCase().includes(search) ||
        invoice.customerName.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All Status' ||
        invoice.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get paginatedInvoices(): Invoice[] {
    const start = (this.currentPage - 1) * this.pageSize;

    return this.filteredInvoices.slice(
      start,
      start + this.pageSize
    );
  }

  get totalPages(): number {
    return Math.max(
      1,
      Math.ceil(this.filteredInvoices.length / this.pageSize)
    );
  }

  get pageNumbers(): number[] {
    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );
  }

  onSearchChange(): void {
    this.currentPage = 1;
  }

  onStatusChange(): void {
    this.currentPage = 1;
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  viewInvoice(invoice: Invoice): void {
    alert(
      'Invoice: ' + invoice.invoiceNo +
      '\nCustomer: ' + invoice.customerName +
      '\nAmount: ₹' + invoice.amount +
      '\nStatus: ' + invoice.status
    );
  }

  generateInvoice(): void {
    alert('Generate Invoice functionality will be connected next.');
  }

  downloadInvoice(invoice: Invoice): void {
    const content = [
      ['Invoice No', 'Customer Name', 'Amount', 'Issue Date', 'Due Date', 'Status'],
      [
        invoice.invoiceNo,
        invoice.customerName,
        invoice.amount.toString(),
        invoice.issueDate,
        invoice.dueDate,
        invoice.status
      ]
    ];

    const csv = content.map(row =>
      row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')
    ).join('\n');

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = invoice.invoiceNo + '.csv';
    link.click();

    window.URL.revokeObjectURL(url);
  }
}
