import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, AfterViewInit {
  @ViewChild('captchaCanvas') captchaCanvas?: ElementRef<HTMLCanvasElement>;

  email = '';
  password = '';
  showPassword = false;
  isSubmitting = false;
  errorMessage = '';

  captchaCode = '';
  captchaInput = '';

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

  ngAfterViewInit(): void {
    this.generateCaptcha();
  }

  generateCaptcha(): void {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.captchaCode = code;
    this.captchaInput = '';
    this.drawCaptchaCanvas();
  }

  private drawCaptchaCanvas(): void {
    const canvas = this.captchaCanvas?.nativeElement;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Subtle blue-tinted background matching login theme
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#eef4ff');
    grad.addColorStop(1, '#e0ecff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Light diagonal noise lines
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(23, 105, 210, 0.22)' : 'rgba(59, 130, 246, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    // Scattered dots
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(11, 40, 80, 0.28)' : 'rgba(29, 78, 216, 0.28)';
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Characters in navy & royal blue shades
    const colors = ['#0b2850', '#1769d2', '#123c7a', '#1d4ed8', '#0f294d', '#1e40af'];
    ctx.textBaseline = 'middle';
    for (let i = 0; i < this.captchaCode.length; i++) {
      const ch = this.captchaCode[i];
      const x = 16 + i * 21;
      const y = height / 2 + (Math.random() * 6 - 3);
      const angle = (Math.random() - 0.5) * 0.32;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.font = '700 20px "IBM Plex Sans", monospace';
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillText(ch, -6, 1);
      ctx.restore();
    }
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitsOnly = input.value.replace(/\D/g, '').slice(0, 10);
    if (input.value !== digitsOnly) {
      input.value = digitsOnly;
    }
    this.email = digitsOnly;
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter your mobile number and password.';
      return;
    }

    if (!/^\d{10}$/.test(this.email.trim())) {
      this.errorMessage = 'Please enter a valid 10-digit mobile number.';
      return;
    }

    if (!this.captchaInput.trim()) {
      this.errorMessage = 'Please enter the security captcha code.';
      return;
    }

    if (this.captchaInput.trim().toUpperCase() !== this.captchaCode) {
      this.errorMessage = 'Invalid captcha code. Please try again.';
      this.generateCaptcha();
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
        this.generateCaptcha();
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
