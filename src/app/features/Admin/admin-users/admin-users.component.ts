
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

interface AdminUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  password?: string;
  confirmPassword?: string;
  role: string;
  status: string;
  lastLogin: string;
  createdDate: string;
}

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.scss']
})
export class AdminUsersComponent implements OnInit  {

  constructor(private router: Router) {}

  roles: string[] = [
    'Super Admin',
    'Admin',
    'Location Manager',
    'Finance Admin',
    'Support Admin'
  ];

  admins: AdminUser[] = [
    {
      id: 1,
      name: 'Administrator',
      email: 'admin@sainikwelfare.org',
      phone: '9876543210',
      role: 'Super Admin',
      status: 'Active',
      lastLogin: '18 Dec 2026',
      createdDate: '01 Aug 2026'
    },
    {
      id: 2,
      name: 'Reservation Admin',
      email: 'reservation@sainikwelfare.org',
      phone: '9876543211',
      role: 'Admin',
      status: 'Active',
      lastLogin: '17 Dec 2026',
      createdDate: '05 Aug 2026'
    },
    {
      id: 3,
      name: 'Delhi Manager',
      email: 'delhi@sainikwelfare.org',
      phone: '9876543212',
      role: 'Location Manager',
      status: 'Active',
      lastLogin: '16 Dec 2026',
      createdDate: '08 Aug 2026'
    },
    {
      id: 4,
      name: 'Finance Team',
      email: 'finance@sainikwelfare.org',
      phone: '9876543213',
      role: 'Finance Admin',
      status: 'Active',
      lastLogin: '15 Dec 2026',
      createdDate: '10 Aug 2026'
    },
    {
      id: 5,
      name: 'Support Team',
      email: 'support@sainikwelfare.org',
      phone: '9876543214',
      role: 'Support Admin',
      status: 'Inactive',
      lastLogin: '10 Dec 2026',
      createdDate: '12 Aug 2026'
    },
    {
      id: 6,
      name: 'Jaipur Manager',
      email: 'jaipur@sainikwelfare.org',
      phone: '9876543215',
      role: 'Location Manager',
      status: 'Active',
      lastLogin: '14 Dec 2026',
      createdDate: '15 Aug 2026'
    },
    {
      id: 7,
      name: 'Old Admin',
      email: 'oldadmin@sainikwelfare.org',
      phone: '9876543216',
      role: 'Admin',
      status: 'Inactive',
      lastLogin: 'Never',
      createdDate: '20 Aug 2026'
    },
    {
      id: 8,
      name: 'Bangalore Manager',
      email: 'bangalore@sainikwelfare.org',
      phone: '9876543217',
      role: 'Location Manager',
      status: 'Active',
      lastLogin: '13 Dec 2026',
      createdDate: '25 Aug 2026'
    }
  ];

  searchText = '';
  selectedRole = 'All';
  selectedStatus = 'All';

  showForm = false;
  isEditMode = false;

  selectedAdmin: AdminUser | null = null;
  editingId: number | null = null;

  formAdmin: AdminUser = this.emptyAdmin();

  // SUMMARY CARDS

  get totalAdmins(): number {
    return this.admins.length;
  }

  get activeAdmins(): number {
    return this.admins.filter(a => a.status === 'Active').length;
  }

  get inactiveAdmins(): number {
    return this.admins.filter(a => a.status === 'Inactive').length;
  }

  get superAdmins(): number {
    return this.admins.filter(a => a.role === 'Super Admin').length;
  }

  // FILTER ADMIN USERS

  get filteredAdmins(): AdminUser[] {
    const search = this.searchText.toLowerCase().trim();

    return this.admins.filter(admin => {

      const matchesSearch =
        admin.name.toLowerCase().includes(search) ||
        admin.email.toLowerCase().includes(search) ||
        admin.phone.includes(search);

      const matchesRole =
        this.selectedRole === 'All' ||
        admin.role === this.selectedRole;

      const matchesStatus =
        this.selectedStatus === 'All' ||
        admin.status === this.selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  // EMPTY ADMIN FORM

  private emptyAdmin(): AdminUser {
    return {
      id: 0,
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      role: '',
      status: 'Active',
      lastLogin: 'Never',
      createdDate: ''
    };
  }

  ngOnInit(): void {
  this.loadSavedAdmins();
}

loadSavedAdmins(): void {
  const savedAdmins = JSON.parse(
    localStorage.getItem('sainikAdmins') || '[]'
  );

  // Avoid duplicate records when loading saved admins
  const savedIds = savedAdmins.map((admin: any) => admin.id);

  const newAdmins = savedAdmins.filter(
    (saved: any) =>
      !this.admins.some(admin => admin.id === saved.id)
  );

  this.admins = [...newAdmins, ...this.admins];
}
  // NAVIGATE TO SEPARATE ADD ADMIN COMPONENT

openAddForm(): void {
  console.log('Add Admin button clicked');

  this.router.navigate(['/admin/admin-users/add-admin-user'])
    .then(success => {
      console.log('Navigation successful:', success);
    })
    .catch(error => {
      console.error('Navigation error:', error);
    });
}

  // EDIT ADMIN

  editAdmin(admin: AdminUser): void {
    this.isEditMode = true;
    this.editingId = admin.id;
    this.formAdmin = { ...admin };
    this.showForm = true;
    this.selectedAdmin = null;
  }

  // SAVE ADMIN (USED BY EXISTING EDIT FORM)

  saveAdmin(form: NgForm): void {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    if (
      this.formAdmin.password !== this.formAdmin.confirmPassword
    ) {
      alert('Password and confirm password do not match.');
      return;
    }

    const duplicateEmail = this.admins.some(admin =>
      admin.email.toLowerCase() === this.formAdmin.email.toLowerCase() &&
      admin.id !== this.editingId
    );

    if (duplicateEmail) {
      alert('This email address is already registered.');
      return;
    }

    if (this.isEditMode && this.editingId !== null) {

      const index = this.admins.findIndex(
        admin => admin.id === this.editingId
      );

      if (index !== -1) {
        this.admins[index] = {
          ...this.formAdmin,
          id: this.editingId
        };
      }

      alert('Admin details updated successfully.');

    } else {

      const newAdmin: AdminUser = {
        ...this.formAdmin,
        id: Math.max(0, ...this.admins.map(a => a.id)) + 1,
        createdDate: this.getToday()
      };

      this.admins.unshift(newAdmin);

      alert('New admin added successfully.');
    }

    this.closeForm();
  }

  // VIEW ADMIN

  viewAdmin(admin: AdminUser): void {
    this.showForm = false;
    this.selectedAdmin = { ...admin };
  }

  closeView(): void {
    this.selectedAdmin = null;
  }

  // CLOSE EDIT FORM

  closeForm(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.editingId = null;
    this.formAdmin = this.emptyAdmin();
  }

  // ACTIVATE / DEACTIVATE

  toggleStatus(admin: AdminUser): void {

    if (admin.role === 'Super Admin' && admin.status === 'Active') {
      alert('The active Super Admin account cannot be deactivated here.');
      return;
    }

    const newStatus =
      admin.status === 'Active' ? 'Inactive' : 'Active';

    const confirmed = confirm(
      'Are you sure you want to ' +
      (newStatus === 'Active' ? 'activate' : 'deactivate') +
      ' ' + admin.name + '?'
    );

    if (confirmed) {
      admin.status = newStatus;
    }
  }

  // DELETE ADMIN

  deleteAdmin(admin: AdminUser): void {

    if (admin.role === 'Super Admin') {
      alert('The Super Admin account cannot be deleted here.');
      return;
    }

    const confirmed = confirm(
      'Are you sure you want to delete ' + admin.name + '?'
    );

    if (confirmed) {
      this.admins = this.admins.filter(a => a.id !== admin.id);
    }
  }

  // GET INITIALS

  getInitials(name: string): string {
    return name
      .split(' ')
      .filter(part => part.length > 0)
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  // ROLE CSS CLASS

  getRoleClass(role: string): string {
    switch (role) {
      case 'Super Admin':
        return 'super-role';

      case 'Admin':
        return 'admin-role';

      case 'Location Manager':
        return 'location-role';

      case 'Finance Admin':
        return 'finance-role';

      case 'Support Admin':
        return 'support-role';

      default:
        return '';
    }
  }

  // TODAY DATE

  private getToday(): string {
    const today = new Date();

    return today.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }
}
