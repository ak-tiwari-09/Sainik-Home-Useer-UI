import { Component } from '@angular/core';

export interface RoomCard {
  id: string;
  title: string;
  branch: string;
  guests: number;
  wifiLabel: string;
  acLabel: string;
  pricePerNight: number;
  available: boolean;
  imageUrl: string;
}

@Component({
  selector: 'app-find-room',
  templateUrl: './find-room.component.html',
  styleUrls: ['./find-room.component.scss']
})
export class FindRoomComponent {
  searchQuery = '';
  selectedLocation = 'Bengaluru Branch';
  checkInDate = '2026-11-15';
  checkOutDate = '2026-11-17';
  selectedGuests = 2;
  sortBy: 'price-asc' | 'price-desc' | 'guests-desc' = 'price-asc';
  bookingConfirmation = '';

  locations = [
    'Bengaluru Branch',
    'Delhi Branch',
    'Mumbai Branch',
    'Chennai Branch',
    'All Locations'
  ];

  guestOptions = [1, 2, 3, 4];

  allRooms: RoomCard[] = [
    {
      id: 'BLR-STD-01',
      title: 'Standard Room',
      branch: 'Bengaluru Branch',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 2000,
      available: true,
      imageUrl: 'assets/images/room-standard.svg'
    },
    {
      id: 'BLR-DLX-02',
      title: 'Deluxe Room',
      branch: 'Bengaluru Branch',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 3000,
      available: true,
      imageUrl: 'assets/images/room-1.png'
    },
    {
      id: 'BLR-EXC-03',
      title: 'Executive Room',
      branch: 'Bengaluru Branch',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 4500,
      available: true,
      imageUrl: 'assets/images/room-executive.svg'
    },
   
    {
      id: 'DEL-STD-01',
      title: 'Standard Room',
      branch: 'Delhi Branch',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 2200,
      available: true,
      imageUrl: 'assets/images/room-standard.svg'
    },
    {
      id: 'DEL-DLX-02',
      title: 'Deluxe Room',
      branch: 'Delhi Branch',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 3200,
      available: true,
      imageUrl: 'assets/images/room-deluxe.svg'
    },
    {
      id: 'MUM-EXC-01',
      title: 'Executive Room',
      branch: 'Mumbai Branch',
      guests: 3,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 4800,
      available: true,
      imageUrl: 'assets/images/room-executive.svg'
    },
    {
      id: 'CHE-STD-01',
      title: 'Standard Room',
      branch: 'Chennai Branch',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 2000,
      available: true,
      imageUrl: 'assets/images/room-standard.svg'
    }
  ];

  get filteredRooms(): RoomCard[] {
    const q = this.searchQuery.trim().toLowerCase();
    const list = this.allRooms.filter((room) => {
      const matchLocation =
        this.selectedLocation === 'All Locations' || room.branch === this.selectedLocation;
      const matchGuests = room.guests >= this.selectedGuests;
      const matchQuery =
        !q ||
        room.title.toLowerCase().includes(q) ||
        room.branch.toLowerCase().includes(q);
      return matchLocation && matchGuests && matchQuery;
    });

    return list.sort((a, b) => {
      if (this.sortBy === 'price-desc') {
        return b.pricePerNight - a.pricePerNight;
      }
      if (this.sortBy === 'guests-desc') {
        return b.guests - a.guests;
      }
      return a.pricePerNight - b.pricePerNight;
    });
  }

  onSearchInput(value: string): void {
    this.searchQuery = value;
  }

  onLocationChange(value: string): void {
    this.selectedLocation = value;
  }

  onGuestsChange(value: string): void {
    this.selectedGuests = Number(value) || 1;
  }

  onDateChange(field: 'checkIn' | 'checkOut', value: string): void {
    if (field === 'checkIn') {
      this.checkInDate = value;
    } else {
      this.checkOutDate = value;
    }
  }

  onSortChange(value: string): void {
    if (value === 'price-desc' || value === 'guests-desc' || value === 'price-asc') {
      this.sortBy = value;
    }
  }

  applySearch(): void {
    this.bookingConfirmation = '';
  }

  bookRoom(room: RoomCard): void {
    this.bookingConfirmation = `Booking initiated for ${room.title} at ${room.branch} (${this.formatDisplayDate(this.checkInDate)} – ${this.formatDisplayDate(this.checkOutDate)}) for ${this.selectedGuests} ${this.selectedGuests === 1 ? 'Guest' : 'Guests'}.`;
  }

  formatDisplayDate(iso: string): string {
    if (!iso) {
      return '';
    }
    const parsed = new Date(iso + 'T00:00:00');
    if (isNaN(parsed.getTime())) {
      return iso;
    }
    return parsed.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }
}

