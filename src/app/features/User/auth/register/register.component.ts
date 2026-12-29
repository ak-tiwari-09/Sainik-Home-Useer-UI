import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, RegisterRequest } from '../../../../core/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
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
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.form.firstname.trim() ||
      !this.form.lastname.trim() ||
      !this.form.email.trim() ||
      !this.form.phonenumber.trim() ||
      !this.form.password ||
      !this.form.confirmPassword
    ) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.form.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long.';
      return;
    }

    if (this.form.password !== this.form.confirmPassword) {
      this.errorMessage = 'Password and Confirm Password do not match.';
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
