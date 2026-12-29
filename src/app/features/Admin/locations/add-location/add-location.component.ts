
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-add-location',
  templateUrl: './add-location.component.html',
  styleUrls: ['./add-location.component.scss']
})
export class AddLocationComponent {

  location = {
    locationName: '',
    locationCode: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    contactPerson: '',
    mobileNumber: '',
    email: '',
    totalRooms: 0,
    availableRooms: 0,
    description: '',
    status: 'Active'
  };

  constructor(private router: Router) {}

  saveLocation(form: NgForm): void {

    if (form.invalid) {
      form.control.markAllAsTouched();
      alert('Please fill all required fields correctly.');
      return;
    }

    if (this.location.availableRooms > this.location.totalRooms) {
      alert('Available rooms cannot exceed total rooms.');
      return;
    }

    const savedLocations = JSON.parse(
      localStorage.getItem('sainikLocations') || '[]'
    );

    const duplicateCode = savedLocations.some(
      (item: any) =>
        item.locationCode.toLowerCase() ===
        this.location.locationCode.trim().toLowerCase()
    );

    if (duplicateCode) {
      alert('This location code already exists.');
      return;
    }

    const newLocation = {
      id: Date.now(),
      ...this.location,
      locationName: this.location.locationName.trim(),
      locationCode: this.location.locationCode.trim().toUpperCase(),
      address: this.location.address.trim(),
      city: this.location.city.trim(),
      state: this.location.state.trim(),
      contactPerson: this.location.contactPerson.trim(),
      email: this.location.email.trim().toLowerCase(),
      totalRooms: Number(this.location.totalRooms),
      availableRooms: Number(this.location.availableRooms)
    };

    savedLocations.push(newLocation);

    localStorage.setItem(
      'sainikLocations',
      JSON.stringify(savedLocations)
    );

    alert('Location added successfully.');

    this.goBack();
  }

  goBack(): void {
    this.router.navigate(['/admin/locations']);
  }

}
