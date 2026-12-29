
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

interface Permission {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

interface PermissionRow {
  name: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

@Component({
  selector: 'app-add-admin-user',
  templateUrl: './add-admin-user.component.html',
  styleUrls: ['./add-admin-user.component.scss']
})
export class AddAdminUserComponent {

  roles: string[] = [
    'Super Admin',
    'Admin',
    'Location Manager',
    'Finance Admin',
    'Support Admin'
  ];

  formAdmin = {
    name: '',
    email: '',
    phone: '',
    role: '',
    password: '',
    confirmPassword: '',
    status: 'Active'
  };

  actions: string[] = ['view', 'create', 'edit', 'delete'];

  permissions: PermissionRow[] = [
    { name: 'Dashboard', view: false, create: false, edit: false, delete: false },
    { name: 'Reservations', view: false, create: false, edit: false, delete: false },
    { name: 'Locations / Branches', view: false, create: false, edit: false, delete: false },
    { name: 'Room Management', view: false, create: false, edit: false, delete: false },
    { name: 'Customers', view: false, create: false, edit: false, delete: false },
    { name: 'Payments', view: false, create: false, edit: false, delete: false },
    { name: 'Invoices & Billing', view: false, create: false, edit: false, delete: false },
    { name: 'Reports & Analytics', view: false, create: false, edit: false, delete: false },
    { name: 'Admin Users', view: false, create: false, edit: false, delete: false },
    { name: 'Roles & Permissions', view: false, create: false, edit: false, delete: false }
  ];

  constructor(private router: Router) {}

  // Change permissions automatically when role is selected
 onRoleChange(role: string): void {

  // Reset all permissions whenever the role changes
  this.permissions.forEach(permission => {
    permission.view = false;
    permission.create = false;
    permission.edit = false;
    permission.delete = false;
  });

}

  // Select or deselect all permissions in one column
  

  // Update an individual permission
  updatePermission(
    permission: PermissionRow,
    action: string,
    checked: boolean
  ): void {
    (permission as any)[action] = checked;
  }

  goBack(): void {
    this.router.navigate(['/admin/admin-users']);
  }

  saveAdmin(form: NgForm): void {

  if (form.invalid) {
    form.control.markAllAsTouched();
    alert('Please fill all required fields correctly.');
    return;
  }

  if (this.formAdmin.password !== this.formAdmin.confirmPassword) {
    alert('Password and Confirm Password do not match.');
    return;
  }

  if (!this.formAdmin.role) {
    alert('Please select an Admin Role.');
    return;
  }

  const savedAdmins = JSON.parse(
    localStorage.getItem('sainikAdmins') || '[]'
  );

  const email = this.formAdmin.email.trim().toLowerCase();

  const duplicateInStorage = savedAdmins.some(
    (admin: any) => admin.email.toLowerCase() === email
  );

  if (duplicateInStorage) {
    alert('This email address is already registered.');
    return;
  }

  const newAdmin = {
    id: Date.now(),
    name: this.formAdmin.name.trim(),
    email: email,
    phone: this.formAdmin.phone,
    role: this.formAdmin.role,
    status: this.formAdmin.status,
    lastLogin: 'Never',
    permissions: this.permissions.map(permission => ({
      ...permission
    })),
    createdDate: new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  };

  savedAdmins.push(newAdmin);

  localStorage.setItem(
    'sainikAdmins',
    JSON.stringify(savedAdmins)
  );

  alert('Admin user created successfully.');

  this.goBack();
}
}
