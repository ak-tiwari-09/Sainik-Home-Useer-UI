import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, RegisterRequest } from '../../../../core/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
[x: string]: any;
  form = {
    firstname: '',
    lastname: '',
    email: '',
    phonenumber: '',
    userId: '',
    password: '',
    confirmPassword: ''
  };

  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;
  submitted = false;
  touched: Record<string, boolean> = {};
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  markTouched(field: string): void {
    this.touched[field] = true;
  }

  onAlphabetInput(field: 'firstname' | 'lastname', event: Event): void {
    const input = event.target as HTMLInputElement;
    const alphaOnly = input.value.replace(/[^A-Za-z\s]/g, '');
    if (input.value !== alphaOnly) {
      input.value = alphaOnly;
    }
    this.form[field] = alphaOnly;
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitsOnly = input.value.replace(/\D/g, '').slice(0, 10);
    if (input.value !== digitsOnly) {
      input.value = digitsOnly;
    }
    this.form.phonenumber = digitsOnly;
  }

  getFieldError(field: string): string {
    const show = this.submitted || this.touched[field];
    if (!show) {
      return '';
    }

    switch (field) {
      case 'firstname': {
        const v = this.form.firstname.trim();
        if (!v) return 'First name is required.';
        if (!/^[A-Za-z\s]{2,}$/.test(v)) return 'Enter at least 2 letters.';
        return '';
      }
      case 'lastname': {
        const v = this.form.lastname.trim();
        if (!v) return 'Last name is required.';
        if (!/^[A-Za-z\s]+$/.test(v)) return 'Letters only.';
        return '';
      }
      case 'email': {
        const v = this.form.email.trim();
        if (!v) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address.';
        return '';
      }
      case 'phonenumber': {
        const v = this.form.phonenumber.trim();
        if (!v) return 'Phone number is required.';
        if (!/^[6-9]\d{9}$/.test(v)) return 'Enter a valid 10-digit mobile number.';
        return '';
      }
      case 'password': {
        const v = this.form.password;
        if (!v) return 'Password is required.';
        if (v.length < 6) return 'Minimum 6 characters required.';
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(v)) {
          return 'Include upper, lower, number & special char.';
        }
        return '';
      }
      case 'confirmPassword': {
        const v = this.form.confirmPassword;
        if (!v) return 'Please confirm your password.';
        if (v !== this.form.password) return 'Passwords do not match.';
        return '';
      }
      default:
        return '';
    }
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';

    const fields = ['firstname', 'lastname', 'email', 'phonenumber', 'password', 'confirmPassword'];
    const hasFieldErrors = fields.some((f) => !!this.getFieldError(f));
    if (hasFieldErrors) {
      this.errorMessage = 'Please fix the highlighted errors before creating your account.';
      return;
    }

    const payload: RegisterRequest = {
      firstname: this.form.firstname.trim(),
      lastname: this.form.lastname.trim(),
      email: this.form.email.trim(),
      password: this.form.password,
      userId: this.form.userId.trim() || this.form.phonenumber.trim(),
      confirmPassword: this.form.confirmPassword,
      phonenumber: this.form.phonenumber.trim()
    };

    this.isSubmitting = true;

    this.authService.registerUser(payload).subscribe({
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
