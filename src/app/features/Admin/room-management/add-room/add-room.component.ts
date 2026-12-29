
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

interface Room {
  id: number;
  roomNumber: string;
  roomType: string;
  location: string;
  price: number;
  capacity: number;
  status: string;
  description: string;
}

@Component({
  selector: 'app-add-room',
  templateUrl: './add-room.component.html',
  styleUrls: ['./add-room.component.scss']
})
export class AddRoomComponent {

  locations: string[] = [
    'Delhi',
    'Mumbai',
    'Bangalore'
  ];

  roomTypes: string[] = [
    'Standard',
    'Deluxe',
    'Premium'
  ];

  statuses: string[] = [
    'Available',
    'Booked',
    'Maintenance'
  ];

  roomForm = {
    roomNumber: '',
    roomType: '',
    location: '',
    price: null as number | null,
    capacity: 1,
    status: 'Available',
    description: ''
  };

  constructor(private router: Router) {}

  // GO BACK TO ROOM MANAGEMENT

  goBack(): void {
    this.router.navigate(['/admin/room-management']);
  }

  // SAVE ROOM

  saveRoom(form: NgForm): void {

    if (form.invalid) {
      form.control.markAllAsTouched();
      alert('Please fill all required fields correctly.');
      return;
    }

    const savedRooms = JSON.parse(
      localStorage.getItem('sainikRooms') || '[]'
    );

    // CHECK DUPLICATE ROOM NUMBER IN SAME LOCATION

    const duplicateRoom = savedRooms.some((room: Room) =>
      room.roomNumber.toLowerCase() ===
        this.roomForm.roomNumber.trim().toLowerCase() &&
      room.location === this.roomForm.location
    );

    if (duplicateRoom) {
      alert('This room number already exists in this location.');
      return;
    }

    const newRoom: Room = {
      id: Date.now(),
      roomNumber: this.roomForm.roomNumber.trim(),
      roomType: this.roomForm.roomType,
      location: this.roomForm.location,
      price: Number(this.roomForm.price),
      capacity: Number(this.roomForm.capacity),
      status: this.roomForm.status,
      description: this.roomForm.description.trim()
    };

    savedRooms.push(newRoom);

    localStorage.setItem(
      'sainikRooms',
      JSON.stringify(savedRooms)
    );

    alert('Room added successfully.');

    this.goBack();
  }

}
