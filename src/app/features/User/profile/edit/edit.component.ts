import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';

export interface ProfileEditPayload {
  name: string;
  email: string;
  phone: string;
  location: string;
}

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnChanges {
  @Input() profileData: ProfileEditPayload = {
    name: '',
    email: '',
    phone: '',
    location: ''
  };

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<ProfileEditPayload>();

  form: ProfileEditPayload = {
    name: '',
    email: '',
    phone: '',
    location: ''
  };

  errorMessage = '';

  ngOnChanges(): void {
    this.form = {
      name: this.profileData?.name || '',
      email: this.profileData?.email || '',
      phone: this.profileData?.phone || '',
      location: this.profileData?.location || ''
    };
    this.errorMessage = '';
  }

  onCancel(): void {
    this.close.emit();
  }

  onSubmit(): void {
    const name = this.form.name.trim();
    const email = this.form.email.trim();
    const phone = this.form.phone.trim();
    const location = this.form.location.trim();

    if (!name || !email || !phone || !location) {
      this.errorMessage = 'Please fill in all profile fields.';
      return;
    }

    this.save.emit({ name, email, phone, location });
  }
}
