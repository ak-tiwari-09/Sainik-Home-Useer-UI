
import { Component } from '@angular/core';

type CustomerStatus = 'Active' | 'VIP' | 'Inactive';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  customerType: string;
  status: CustomerStatus;
}

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.scss']
})
export class CustomersComponent {

  searchText = '';
  currentPage = 1;
  pageSize = 5;

  // Sample customer data
  customers: Customer[] = [
    {
      id: 1,
      name: 'Rohit Sharma',
      email: 'rohit.sharma@email.com',
      phone: '+91 98765 43210',
      customerType: 'Individual',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Singh',
      email: 'priya.singh@email.com',
      phone: '+91 87654 32109',
      customerType: 'Corporate',
      status: 'VIP'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit.kumar@email.com',
      phone: '+91 76543 21098',
      customerType: 'Individual',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Neha Verma',
      email: 'neha.verma@email.com',
      phone: '+91 65432 10987',
      customerType: 'Government',
      status: 'VIP'
    },
    {
      id: 5,
      name: 'Suresh Patel',
      email: 'suresh.patel@email.com',
      phone: '+91 54321 09876',
      customerType: 'Corporate',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Anjali Rao',
      email: 'anjali.rao@email.com',
      phone: '+91 98765 12345',
      customerType: 'Individual',
      status: 'Inactive'
    },
    {
      id: 7,
      name: 'Vikram Das',
      email: 'vikram.das@email.com',
      phone: '+91 91234 56789',
      customerType: 'Corporate',
      status: 'Active'
    },
    {
      id: 8,
      name: 'Kiran Reddy',
      email: 'kiran.reddy@email.com',
      phone: '+91 99887 76655',
      customerType: 'Government',
      status: 'VIP'
    }
  ];

  // Summary values matching the reference design
  totalCustomers = 250;
  activeCustomers = 210;
  inactiveCustomers = 40;
  vipCustomers = 25;

  get filteredCustomers(): Customer[] {
    const search = this.searchText.toLowerCase().trim();

    return this.customers.filter(customer =>
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.phone.toLowerCase().includes(search) ||
      customer.customerType.toLowerCase().includes(search) ||
      customer.status.toLowerCase().includes(search)
    );
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredCustomers.length / this.pageSize));
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get paginatedCustomers(): Customer[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCustomers.slice(start, start + this.pageSize);
  }

  get startEntry(): number {
    return this.filteredCustomers.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endEntry(): number {
    return Math.min(
      this.currentPage * this.pageSize,
      this.filteredCustomers.length
    );
  }

  onSearch(value: string): void {
    this.searchText = value;
    this.currentPage = 1;
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  addCustomer(): void {
    alert('Add Customer form will be created next.');
  }

  viewCustomer(customer: Customer): void {
    alert(
      'Customer Details\n\n' +
      'Name: ' + customer.name + '\n' +
      'Email: ' + customer.email + '\n' +
      'Phone: ' + customer.phone + '\n' +
      'Customer Type: ' + customer.customerType + '\n' +
      'Status: ' + customer.status
    );
  }

  editCustomer(customer: Customer): void {
    alert('Edit Customer: ' + customer.name);
  }

  deleteCustomer(customer: Customer): void {
    if (confirm('Are you sure you want to delete ' + customer.name + '?')) {
      this.customers = this.customers.filter(
        item => item.id !== customer.id
      );

      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages;
      }
    }
  }
}
