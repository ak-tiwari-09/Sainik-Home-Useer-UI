import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, CreateUserRequest } from '../../../core/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  form = {
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    phoneNumber: '',
    gender: 'Male',
    dob: '',
    password: '',
    remarks: '',
    imageName: ''
  };

  showPassword = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.form.imageName = file ? file.name : '';
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.form.firstName.trim() ||
      !this.form.lastName.trim() ||
      !this.form.userName.trim() ||
      !this.form.email.trim() ||
      !this.form.phoneNumber.trim() ||
      !this.form.dob ||
      !this.form.password
    ) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.form.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long.';
      return;
    }

    const dobIso = new Date(this.form.dob + 'T00:00:00.000Z').toISOString();

    const payload: CreateUserRequest = {
      role_Id_FK: 'User',
      firstName: this.form.firstName.trim(),
      lastName: this.form.lastName.trim(),
      gender: this.form.gender,
      dob: dobIso,
      imageName: this.form.imageName || 'default.png',
      isEnabled: true,
      remarks: this.form.remarks.trim(),
      userName: this.form.userName.trim(),
      email: this.form.email.trim(),
      phoneNumber: this.form.phoneNumber.trim(),
      password: this.form.password
    };

    this.isSubmitting = true;

    this.authService.createUser(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Account registered successfully! You can now sign in.';
      },
      error: (err) => {
        this.isSubmitting = false;
        const apiMsg = err?.error?.message || err?.error?.title;
        this.errorMessage = apiMsg || 'Registration failed. Please check your details and try again.';
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
