import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  showPassword = false;
  isSubmitting = false;
  errorMessage = '';

  isResetOpen = false;
  resetForm = {
    username: '',
    newPassword: '',
    confirmPassword: ''
  };
  showResetNewPassword = false;
  showResetConfirmPassword = false;
  isResetting = false;
  resetError = '';
  resetSuccess = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter your phone number/username and password.';
      return;
    }

    this.isSubmitting = true;

    this.authService.loginWithApi(this.email, this.password).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage =
          err?.error?.error_description ||
          err?.error?.message ||
          'Invalid username or password. Please try again.';
      }
    });
  }

  openResetModal(): void {
    this.isResetOpen = true;
    this.resetError = '';
    this.resetSuccess = '';
    this.resetForm = {
      username: this.email.trim(),
      newPassword: '',
      confirmPassword: ''
    };
  }

  closeResetModal(): void {
    if (!this.isResetting) {
      this.isResetOpen = false;
    }
  }

  onResetPasswordSubmit(): void {
    if (this.isResetting) {
      return;
    }

    this.resetError = '';
    this.resetSuccess = '';

    if (
      !this.resetForm.username.trim() ||
      !this.resetForm.newPassword ||
      !this.resetForm.confirmPassword
    ) {
      this.resetError = 'Please fill in username, new password, and confirm password.';
      return;
    }

    if (this.resetForm.newPassword.length < 6) {
      this.resetError = 'New password must be at least 6 characters long.';
      return;
    }

    if (this.resetForm.newPassword !== this.resetForm.confirmPassword) {
      this.resetError = 'New password and confirm password do not match.';
      return;
    }

    this.isResetting = true;

    this.authService
      .resetPassword({
        username: this.resetForm.username.trim(),
        newPassword: this.resetForm.newPassword,
        confirmPassword: this.resetForm.confirmPassword
      })
      .subscribe({
        next: () => {
          this.isResetting = false;
          this.resetSuccess = 'Password reset successfully! You can now sign in with your new password.';
          this.email = this.resetForm.username.trim();
          this.password = '';
        },
        error: (err) => {
          this.isResetting = false;
          this.resetError =
            err?.error?.message ||
            err?.error?.title ||
            'Unable to reset password. Please check your username and try again.';
        }
      });
  }
}
