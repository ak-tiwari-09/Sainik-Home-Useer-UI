import { Component, NgZone, OnInit } from '@angular/core';
import { AuthService } from '../../../core/auth.service';
import { LocationService, SupportInquiryItem } from '../../../core/location.service';
import { AppTheme, ThemeService } from '../../../core/theme.service';

interface FaqItem {
  question: string;
  answer: string;
  open: boolean;
}

@Component({
  selector: 'app-site-settings',
  templateUrl: './site-settings.component.html',
  styleUrls: ['./site-settings.component.scss']
})
export class SiteSettingsComponent implements OnInit {
  private readonly avatarStorageKey = 'profileAvatar';
  private readonly profileStorageKey = 'profileDetails';
  profileForm = {
    name: 'Pratiksha M',
    email: 'pratiksha456@gmail.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, Karnataka',
    avatarUrl: ''
  };

  passwordForm = {
    username: '',
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  showOldPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  supportForm = {
    subject: '',
    message: ''
  };
  supportInquiries: SupportInquiryItem[] = [];
  isLoadingInquiries = false;
  isSendingInquiry = false;

  faqs: FaqItem[] = [
    {
      question: 'How do I book a Sainik Welfare guest house room?',
      answer: 'Go to Find a Room from the sidebar, choose your preferred branch and room type, select your check-in and check-out dates, and confirm your booking.',
      open: false
    },
    {
      question: 'What documents are required at check-in?',
      answer: 'Please carry your valid Ex-Servicemen / ESM Dependent Identity Card along with a government-issued photo ID (Aadhaar, PAN, or Passport) and your booking ID.',
      open: false
    },
    {
      question: 'How can I cancel an upcoming reservation?',
      answer: 'Open My Reservations from the sidebar, locate your upcoming booking, and click Cancel Booking. Cancellations made 24 hours before check-in are eligible for a full refund.',
      open: false
    },
    {
      question: 'Where can I download my payment receipt or invoice?',
      answer: 'Navigate to Payments & Invoices from the sidebar and click Download or View on any transaction to save your receipt.',
      open: false
    }
  ];

  toastMessage = '';
  errorMessage = '';
  isSaving = false;
  isUpdatingPassword = false;
  isThemeExpanded = false;

  constructor(
    public themeService: ThemeService,
    private authService: AuthService,
    private locationService: LocationService,
    private ngZone: NgZone
  ) {
    this.loadSavedProfile();
    this.loadLoggedInMobile();
  }

  ngOnInit(): void {
    this.loadSavedProfile();
    this.loadLoggedInMobile();
    this.loadProfileFromApi();
    this.loadSupportInquiries();
  }

  private loadSupportInquiries(): void {
    this.isLoadingInquiries = true;
    this.locationService.getSupportInquiries().subscribe({
      next: (list) => {
        this.supportInquiries = list;
        this.isLoadingInquiries = false;
      },
      error: () => {
        this.supportInquiries = [];
        this.isLoadingInquiries = false;
      }
    });
  }

  private loadProfileFromApi(): void {
    const userId = this.authService.getUserId();
    this.locationService.getUserProfile(userId).subscribe((profile) => {
      if (!profile) {
        return;
      }
      const fullName =
        profile.fullName ||
        [profile.firstName, profile.lastName].filter(Boolean).join(' ');
      const locationText =
        profile.addressLine ||
        [profile.cityName, profile.stateName].filter(Boolean).join(', ');

      if (fullName) {
        this.profileForm.name = fullName;
      }
      if (profile.email) {
        this.profileForm.email = profile.email;
      }
      if (profile.mobileNumber) {
        this.profileForm.phone = profile.mobileNumber;
      }
      if (locationText) {
        this.profileForm.location = locationText;
      }
      if (profile.userName || profile.mobileNumber) {
        this.passwordForm.username = profile.userName || profile.mobileNumber;
      }
    });
  }

  private loadLoggedInMobile(): void {
    const loggedInMobile = this.authService.getUsername() || this.authService.getDisplayName();
    if (loggedInMobile && loggedInMobile !== 'User') {
      this.passwordForm.username = loggedInMobile;
    }
  }

  private loadSavedProfile(): void {
    const savedAvatar = localStorage.getItem(this.avatarStorageKey);
    if (savedAvatar && !savedAvatar.endsWith('profile-avatar.svg')) {
      this.profileForm.avatarUrl = savedAvatar;
    }

    const savedDetails = localStorage.getItem(this.profileStorageKey);
    if (savedDetails) {
      try {
        const parsed = JSON.parse(savedDetails) as Partial<typeof this.profileForm>;
        this.profileForm.name = parsed.name || this.profileForm.name;
        this.profileForm.email = parsed.email || this.profileForm.email;
        this.profileForm.phone = parsed.phone || this.profileForm.phone;
        this.profileForm.location = parsed.location || this.profileForm.location;
      } catch {
        // Ignore malformed saved profile JSON
      }
    }
  }

  onAvatarSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Please select a valid image file.';
      this.toastMessage = '';
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        return;
      }

      this.resizeImage(rawDataUrl, 240, 0.82, (finalUrl) => {
        this.ngZone.run(() => {
          this.profileForm.avatarUrl = finalUrl;
          this.persistAvatar(finalUrl, rawDataUrl);
          this.errorMessage = '';
          this.toastMessage = 'Profile photo updated.';
        });
      });
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  private persistAvatar(primaryUrl: string, rawDataUrl: string): void {
    try {
      localStorage.setItem(this.avatarStorageKey, primaryUrl);
    } catch {
      this.resizeImage(rawDataUrl, 150, 0.7, (compactUrl) => {
        try {
          localStorage.setItem(this.avatarStorageKey, compactUrl);
          this.profileForm.avatarUrl = compactUrl;
        } catch {
          // Storage quota exceeded even for compact image
        }
      });
    }
  }

  private resizeImage(dataUrl: string, maxSize: number, quality: number, done: (url: string) => void): void {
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
      done(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => done(dataUrl);
    img.src = dataUrl;
  }

  selectTheme(theme: AppTheme): void {
    this.themeService.applyTheme(theme);
    this.errorMessage = '';
    this.toastMessage = `Theme changed to ${theme.name}.`;
  }

  updatePassword(): void {
    this.errorMessage = '';
    this.toastMessage = '';

    if (!this.passwordForm.oldPassword || !this.passwordForm.newPassword || !this.passwordForm.confirmPassword) {
      this.errorMessage = 'Please fill Old Password, New Password, and Confirm Password.';
      return;
    }
    if (this.passwordForm.newPassword.length < 6) {
      this.errorMessage = 'New Password must be at least 6 characters long.';
      return;
    }
    if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
      this.errorMessage = 'New Password and Confirm Password do not match.';
      return;
    }

    this.isUpdatingPassword = true;
    this.authService
      .changePassword({
        currentPassword: this.passwordForm.oldPassword,
        newPassword: this.passwordForm.newPassword
      })
      .subscribe({
        next: (res) => {
          this.isUpdatingPassword = false;
          if (res?.success === false || res?.data?.isSuccess === false) {
            this.errorMessage =
              res?.message || res?.data?.message || 'Failed to change password.';
            return;
          }
          this.passwordForm.oldPassword = '';
          this.passwordForm.newPassword = '';
          this.passwordForm.confirmPassword = '';
          this.toastMessage = res?.message || 'Password changed successfully.';
        },
        error: (err) => {
          this.isUpdatingPassword = false;
          const apiMsg =
            err?.error?.message ||
            err?.error?.title ||
            (typeof err?.error === 'string' ? err.error : '') ||
            '';
          this.errorMessage = apiMsg || 'Failed to change password. Please check your current password.';
        }
      });
  }

  saveAllSettings(): void {
    this.errorMessage = '';
    this.toastMessage = '';

    if (
      !this.profileForm.name.trim() ||
      !this.profileForm.email.trim() ||
      !this.profileForm.phone.trim() ||
      !this.profileForm.location.trim()
    ) {
      this.errorMessage = 'Please complete all profile fields before saving.';
      return;
    }

    const hasPasswordInput =
      this.passwordForm.oldPassword ||
      this.passwordForm.newPassword ||
      this.passwordForm.confirmPassword;

    if (hasPasswordInput) {
      if (!this.passwordForm.oldPassword || !this.passwordForm.newPassword || !this.passwordForm.confirmPassword) {
        this.errorMessage = 'Please fill Old Password, New Password, and Confirm Password.';
        return;
      }
      if (this.passwordForm.newPassword.length < 6) {
        this.errorMessage = 'New Password must be at least 6 characters long.';
        return;
      }
      if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
        this.errorMessage = 'New Password and Confirm Password do not match.';
        return;
      }

      this.isSaving = true;
      this.authService
        .changePassword({
          currentPassword: this.passwordForm.oldPassword,
          newPassword: this.passwordForm.newPassword
        })
        .subscribe({
          next: (res) => {
            if (res?.success === false || res?.data?.isSuccess === false) {
              this.isSaving = false;
              this.errorMessage =
                res?.message || res?.data?.message || 'Failed to change password.';
              return;
            }
            this.passwordForm.oldPassword = '';
            this.passwordForm.newPassword = '';
            this.passwordForm.confirmPassword = '';
            this.persistProfileToStorage();
            this.isSaving = false;
            this.toastMessage =
              res?.message || 'Password changed and settings saved successfully.';
          },
          error: (err) => {
            this.isSaving = false;
            const apiMsg =
              err?.error?.message ||
              err?.error?.title ||
              (typeof err?.error === 'string' ? err.error : '') ||
              '';
            this.errorMessage = apiMsg || 'Failed to change password. Please check your current password.';
          }
        });
      return;
    }

    this.persistProfileToStorage();
    this.toastMessage = 'Settings saved successfully.';
  }

  private persistProfileToStorage(): void {
    try {
      localStorage.setItem(
        this.profileStorageKey,
        JSON.stringify({
          name: this.profileForm.name,
          email: this.profileForm.email,
          phone: this.profileForm.phone,
          location: this.profileForm.location
        })
      );
      if (this.profileForm.avatarUrl) {
        localStorage.setItem(this.avatarStorageKey, this.profileForm.avatarUrl);
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }

  sendSupportMessage(): void {
    this.errorMessage = '';
    this.toastMessage = '';

    if (!this.supportForm.subject.trim() || !this.supportForm.message.trim()) {
      this.errorMessage = 'Please enter both a support subject and message.';
      return;
    }

    const payload = {
      subject: this.supportForm.subject.trim(),
      message: this.supportForm.message.trim()
    };

    this.isSendingInquiry = true;
    this.locationService.createSupportInquiry(payload).subscribe({
      next: () => {
        this.isSendingInquiry = false;
        this.toastMessage = 'Your support message has been sent. Our helpdesk will respond shortly.';
        this.supportForm = { subject: '', message: '' };
        this.loadSupportInquiries();
      },
      error: () => {
        this.isSendingInquiry = false;
        this.supportInquiries = [
          {
            supportInquiryId: Date.now(),
            userId: this.authService.getUserId(),
            subject: payload.subject,
            message: payload.message,
            status: 'Open',
            createdDate: new Date().toISOString(),
            modifiedDate: null
          },
          ...this.supportInquiries
        ];
        this.toastMessage = 'Your support message has been recorded. Our helpdesk will respond shortly.';
        this.supportForm = { subject: '', message: '' };
      }
    });
  }
}
