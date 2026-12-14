
import { Component } from '@angular/core';

interface Room {
  name: string;
  location: string;
  type: string;
  description: string;
  image: string;
  beds: number;
  guests: number;
  price: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  today = new Date().toISOString().split('T')[0];

  currentYear = new Date().getFullYear();

  searchError = '';

  search = {
    location: '',
    checkIn: '',
    checkOut: '',
    guests: '1'
  };

  rooms: Room[] = [

    {
      name: 'Deluxe Double Room',
      location: 'Delhi',
      type: 'Popular',
      description: 'Spacious room with comfortable beds and modern facilities.',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      beds: 2,
      guests: 2,
      price: 2500
    },

    {
      name: 'Premium Family Room',
      location: 'Pune',
      type: 'Family Stay',
      description: 'A relaxing family room with spacious interiors and comfort.',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      beds: 2,
      guests: 4,
      price: 3500
    },

    {
      name: 'Standard Single Room',
      location: 'Mumbai',
      type: 'Budget Friendly',
      description: 'Affordable accommodation with essential amenities.',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      beds: 1,
      guests: 1,
      price: 1500
    },

    {
      name: 'Executive Room',
      location: 'Bangalore',
      type: 'Premium',
      description: 'Enjoy a comfortable stay in an elegant and peaceful room.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800',
      beds: 2,
      guests: 2,
      price: 3000
    },

    {
      name: 'Comfort Double Room',
      location: 'Delhi',
      type: 'Comfort Stay',
      description: 'Well-maintained room suitable for a comfortable stay.',
      image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800',
      beds: 2,
      guests: 2,
      price: 2200
    },

    {
      name: 'Family Suite',
      location: 'Pune',
      type: 'Family Stay',
      description: 'Spacious suite designed for families and group stays.',
      image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800',
      beds: 3,
      guests: 5,
      price: 4500
    }

  ];

  filteredRooms: Room[] = [...this.rooms];


  // Smooth scroll to home section
  scrollTo(sectionId: string, event: Event): void {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  // Search Rooms
  searchRooms(): void {

    this.searchError = '';

    if (!this.search.checkIn || !this.search.checkOut) {
      this.searchError = 'Please select check-in and check-out dates.';
      return;
    }

    if (this.search.checkIn < this.today) {
      this.searchError = 'Check-in date cannot be in the past.';
      return;
    }

    if (this.search.checkOut <= this.search.checkIn) {
      this.searchError = 'Check-out date must be after check-in date.';
      return;
    }

    this.filteredRooms = this.rooms.filter(room => {

      const locationMatch =
        !this.search.location ||
        room.location === this.search.location;

      const guestMatch =
        room.guests >= Number(this.search.guests);

      return locationMatch && guestMatch;

    });

    document.getElementById('rooms')?.scrollIntoView({
      behavior: 'smooth'
    });

  }


  // Reset Search
  resetSearch(): void {

    this.search = {
      location: '',
      checkIn: '',
      checkOut: '',
      guests: '1'
    };

    this.searchError = '';

    this.filteredRooms = [...this.rooms];

  }

}
