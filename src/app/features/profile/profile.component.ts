import { Component, NgZone } from '@angular/core';
import { ProfileEditPayload } from './edit/edit.component';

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
    avatarUrl: ''
  };

  bookingSummary = {
    upcoming: 2,
    completed: 5,
    totalSpent: 9500
  };

  loyaltyPoints = 250;

  isEditOpen = false;
  toastMessage = '';

  // constructor(private ngZone: NgZone) {
  //   const savedAvatar = localStorage.getItem('profileAvatar');
  //   if (savedAvatar && !savedAvatar.endsWith('profile-avatar.svg')) {
  //     this.profile.avatarUrl = savedAvatar;
  //   }
  // }
constructor(private ngZone: NgZone) {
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
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        return;
      }

      this.resizeImage(rawDataUrl, 320, (finalUrl) => {
        this.ngZone.run(() => {
          this.profile.avatarUrl = finalUrl;
           try {
          // Save new image first
          localStorage.setItem('profileAvatar', finalUrl);
       // Update displayed image only after saving
          this.profile.avatarUrl = finalUrl;

          this.toastMessage = 'Profile photo updated.';
          } catch {
            // Ignore storage quota errors while keeping in-memory preview
          }
          this.toastMessage = 'Profile photo updated.';
        });
      });
    };

    reader.readAsDataURL(file);
    input.value = '';
  }

  private resizeImage(dataUrl: string, maxSize: number, done: (url: string) => void): void {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width || 1, img.height || 1));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        done(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      done(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => done(dataUrl);
    img.src = dataUrl;
  }

  // onAvatarError(): void {
  //   this.profile.avatarUrl = '';
  //   localStorage.removeItem('profileAvatar');
  // }
   onAvatarError(): void {
   // Do not delete the previously saved profile picture.
     console.warn('Unable to display the saved profile picture.');
   }

  openEditPopup(): void {
    this.toastMessage = '';
    this.isEditOpen = true;
  }

  closeEditPopup(): void {
    this.isEditOpen = false;
  }

  onProfileSaved(updated: ProfileEditPayload): void {
    this.profile.name = updated.name;
    this.profile.email = updated.email;
    this.profile.phone = updated.phone;
    this.profile.location = updated.location;
    this.isEditOpen = false;
    this.toastMessage = 'Profile information updated.';
  }

  onRedeemPoints(): void {
    this.toastMessage = `${this.loyaltyPoints} loyalty points can be redeemed at booking checkout.`;
  }
}
