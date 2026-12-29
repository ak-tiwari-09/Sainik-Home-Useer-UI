import { Component } from '@angular/core';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent {
  accountUserName = '9876543234';

  oldPassword = '';
  newPassword = '';
  confirmPassword = '';

  showOldPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  errorMessage = '';
  successMessage = '';

  savePassword(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.oldPassword || !this.newPassword || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.newPassword.length < 6) {
      this.errorMessage = 'New password must be at least 6 characters long.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'New Password and Confirm Password do not match.';
      return;
    }

    if (this.oldPassword === this.newPassword) {
      this.errorMessage = 'New password must be different from old password.';
      return;
    }

    // Connect your change-password API here.
    this.successMessage = 'Password details validated successfully.';
  }

  cancelPassword(): void {
    this.oldPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';

    this.showOldPassword = false;
    this.showNewPassword = false;
    this.showConfirmPassword = false;

    this.errorMessage = '';
    this.successMessage = '';
  }
}

