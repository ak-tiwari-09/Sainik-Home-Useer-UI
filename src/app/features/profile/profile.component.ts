import { Component } from '@angular/core';

export type AccountSettingAction =
  | 'password'
  | 'email'
  | 'mobile'
  | 'address'
  | 'notifications'
  | 'editProfile';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
 
  profile = {
    name: 'Pratiksha M',
    role: 'Registered User',
    email: 'pratiksha456@gmail.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, Karnataka',
    memberSince: '15 Nov 2026',
    lastLogin: 'Today, 10:30 AM',
    avatarUrl: 'assets/images/profile-avatar.svg'
  };

  bookingSummary = {
    upcoming: 2,
    completed: 5,
    totalSpent: 9500
  };

  loyaltyPoints = 250;

  activeModal: AccountSettingAction | null = null;
  modalInputValue = '';
  modalTitle = '';
  modalFieldLabel = '';
  toastMessage = '';

  editName = '';
  editEmail = '';
  editPhone = '';
  editLocation = '';
  
  emailNotifications = true;
  smsNotifications = true;

  settingsItems: { key: AccountSettingAction; label: string }[] = [
    { key: 'password', label: 'Change Password' },
    { key: 'email', label: 'Update Email' },
    { key: 'mobile', label: 'Update Mobile Number' },
    { key: 'address', label: 'Update Address' },
    { key: 'notifications', label: 'Notification Preferences' }
  ];

  constructor() {

    const savedAvatar = localStorage.getItem('profileAvatar');

    if (savedAvatar) {
      this.profile.avatarUrl = savedAvatar;
    }

  }

  onAvatarSelected(event: Event): void {

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.toastMessage = 'Please select a valid image.';
      input.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {

      if (typeof reader.result === 'string') {

        this.profile.avatarUrl = reader.result;

        localStorage.setItem('profileAvatar', reader.result);

        this.toastMessage = 'Profile photo updated.';

      }

    };

    reader.readAsDataURL(file);

    input.value = '';

  }

  openModal(action: AccountSettingAction): void {

    this.activeModal = action;
    this.toastMessage = '';

    if (action === 'editProfile') {

      this.modalTitle = 'Edit Profile';
      this.editName = this.profile.name;
      this.editEmail = this.profile.email;
      this.editPhone = this.profile.phone;
      this.editLocation = this.profile.location;

    } else if (action === 'email') {

      this.modalTitle = 'Update Email';
      this.modalFieldLabel = 'Email Address';
      this.modalInputValue = this.profile.email;

    } else if (action === 'mobile') {

      this.modalTitle = 'Update Mobile Number';
      this.modalFieldLabel = 'Mobile Number';
      this.modalInputValue = this.profile.phone;

    } else if (action === 'address') {

      this.modalTitle = 'Update Address';
      this.modalFieldLabel = 'City & State';
      this.modalInputValue = this.profile.location;

    } else if (action === 'password') {

      this.modalTitle = 'Change Password';
      this.modalFieldLabel = 'New Password';
      this.modalInputValue = '';

    } else {

      this.modalTitle = 'Notification Preferences';

    }

  }

  closeModal(): void {

    this.activeModal = null;

  }

  saveModal(): void {

    if (this.activeModal === 'editProfile') {

      if (this.editName.trim()) {
        this.profile.name = this.editName.trim();
      }

      if (this.editEmail.trim()) {
        this.profile.email = this.editEmail.trim();
      }

      if (this.editPhone.trim()) {
        this.profile.phone = this.editPhone.trim();
      }

      if (this.editLocation.trim()) {
        this.profile.location = this.editLocation.trim();
      }

      this.toastMessage = 'Profile information updated.';

    } else if (this.activeModal === 'email' && this.modalInputValue.trim()) {

      this.profile.email = this.modalInputValue.trim();
      this.toastMessage = 'Email updated successfully.';

    } else if (this.activeModal === 'mobile' && this.modalInputValue.trim()) {

      this.profile.phone = this.modalInputValue.trim();
      this.toastMessage = 'Mobile number updated successfully.';

    } else if (this.activeModal === 'address' && this.modalInputValue.trim()) {

      this.profile.location = this.modalInputValue.trim();
      this.toastMessage = 'Address updated successfully.';

    } else if (this.activeModal === 'password') {

      this.toastMessage = 'Password updated successfully.';

    } else if (this.activeModal === 'notifications') {

      this.toastMessage = 'Notification preferences saved.';

    }

    this.activeModal = null;

  }

  redeemPoints(): void {

    if (this.loyaltyPoints > 0) {

      this.toastMessage =
        `${this.loyaltyPoints} Loyalty Points ready to apply on your next room booking.`;

    }

  }

}