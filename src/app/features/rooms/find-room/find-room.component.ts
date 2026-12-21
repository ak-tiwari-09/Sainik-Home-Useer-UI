import { Component, OnInit } from '@angular/core';
import { CityItem, LocationService, StateItem } from '../../../core/location.service';

export interface RoomCard {
  id: string;
  title: string;
  state: string;
  branch: string;
  area: string;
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
export class FindRoomComponent implements OnInit {
  searchQuery = '';
  selectedStateId: number | 'all' = 'all';
  selectedCityName = 'Bengaluru';
  checkInDate = '2026-11-15';
  checkOutDate = '2026-11-17';
  selectedGuests = 1;
  sortBy: 'price-asc' | 'price-desc' | 'guests-desc' = 'price-asc';
  bookingConfirmation = '';
  selectedRoomForBooking: RoomCard | null = null;

  states: StateItem[] = [];
  allCities: CityItem[] = [];

  guestOptions = [1, 2, 3, 4];

  allRooms: RoomCard[] = [
    {
      id: 'BLR-STD-01',
      title: 'Standard Room',
      state: 'Karnataka',
      branch: 'Bengaluru',
      area: 'JP Nagar 7th Phase',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 2000,
      available: true,
      imageUrl: 'assets/images/Hotel-room.png'
    },
    {
      id: 'BLR-DLX-02',
      title: 'Deluxe Room',
      state: 'Karnataka',
      branch: 'Bengaluru',
      area: 'Indiranagar',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 3000,
      available: true,
      imageUrl: 'assets/images/room-3.png'
    },
    {
      id: 'BLR-FAM-03',
      title: 'Family Room',
      state: 'Karnataka',
      branch: 'Bengaluru',
      area: 'Hebbal',
      guests: 4,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 4000,
      available: true,
      imageUrl: 'assets/images/room-1.png'
    },
    {
      id: 'DEL-STD-01',
      title: 'Standard Room',
      state: 'Delhi',
      branch: 'New Delhi',
      area: 'Dhaula Kuan',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 2200,
      available: true,
      imageUrl: 'assets/images/Hotel-room.png'
    },
    {
      id: 'DEL-DLX-02',
      title: 'Deluxe Room',
      state: 'Delhi',
      branch: 'New Delhi',
      area: 'Chanakyapuri',
      guests: 3,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 3200,
      available: true,
      imageUrl: 'assets/images/room-3.png'
    },
    {
      id: 'MUM-EXC-01',
      title: 'Executive Room',
      state: 'Maharashtra',
      branch: 'Mumbai',
      area: 'Colaba',
      guests: 3,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 4800,
      available: true,
      imageUrl: 'assets/images/room-1.png'
    },
    {
      id: 'GOA-DLX-01',
      title: 'Deluxe Room',
      state: 'Goa',
      branch: 'Panaji',
      area: 'Miramar',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 3500,
      available: true,
      imageUrl: 'assets/images/room-3.png'
    },
    {
      id: 'CHE-STD-01',
      title: 'Standard Room',
      state: 'Tamil Nadu',
      branch: 'Chennai',
      area: 'Adyar',
      guests: 2,
      wifiLabel: 'Free WiFi',
      acLabel: 'AC',
      pricePerNight: 2000,
      available: true,
      imageUrl: 'assets/images/Hotel-room.png'
    }
  ];

  constructor(private readonly locationService: LocationService) {}

  ngOnInit(): void {
    this.locationService.getAllStates().subscribe((states) => {
      this.states = states;
      const karnataka = states.find((s) => s.stateName.toLowerCase() === 'karnataka');
      if (karnataka) {
        this.selectedStateId = karnataka.stateId;
      }
    });

    this.locationService.getAllCities().subscribe((cities) => {
      this.allCities = cities;
      const bengaluru = cities.find((c) => c.cityName.toLowerCase() === 'bengaluru');
      if (bengaluru) {
        this.selectedCityName = bengaluru.cityName;
      } else if (cities.length > 0) {
        this.selectedCityName = 'All Cities';
      }
    });
  }

  get filteredCities(): CityItem[] {
    if (this.selectedStateId === 'all') {
      return this.allCities;
    }
    return this.allCities.filter((c) => c.stateId === this.selectedStateId);
  }

  get filteredRooms(): RoomCard[] {
    const q = this.searchQuery.trim().toLowerCase();
    const selectedStateObj = this.states.find((s) => s.stateId === this.selectedStateId);
    const list = this.allRooms.filter((room) => {
      const matchState =
        this.selectedStateId === 'all' ||
        !selectedStateObj ||
        room.state.toLowerCase() === selectedStateObj.stateName.toLowerCase();
      const matchCity =
        this.selectedCityName === 'All Cities' ||
        room.branch.toLowerCase() === this.selectedCityName.toLowerCase();
      const matchGuests = room.guests >= this.selectedGuests;
      const matchQuery =
        !q ||
        room.title.toLowerCase().includes(q) ||
        room.branch.toLowerCase().includes(q) ||
        room.state.toLowerCase().includes(q);
      return matchState && matchCity && matchGuests && matchQuery;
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

  onStateChange(value: string): void {
    this.selectedStateId = value === 'all' ? 'all' : Number(value);
    const citiesForState = this.filteredCities;
    this.selectedCityName = citiesForState.length > 0 ? citiesForState[0].cityName : 'All Cities';
  }

  onCityChange(value: string): void {
    this.selectedCityName = value;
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

  openBookModal(room: RoomCard): void {
    this.bookingConfirmation = '';
    this.selectedRoomForBooking = room;
  }

  closeBookModal(): void {
    this.selectedRoomForBooking = null;
  }

  onRoomBooked(event: { bookingId: string; message: string }): void {
    this.bookingConfirmation = event.message;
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
