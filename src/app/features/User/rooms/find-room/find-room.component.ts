import { Component, OnInit } from '@angular/core';
import { AvailableRoomItem, CityItem, GuestCapacityOption, LocationService, StateItem } from '../../../../core/location.service';

export type RoomCard = AvailableRoomItem & { area?: string };

@Component({
  selector: 'app-find-room',
  templateUrl: './find-room.component.html',
  styleUrls: ['./find-room.component.scss']
})
export class FindRoomComponent implements OnInit {
  searchQuery = '';
  selectedStateId: number | 'all' = 'all';
  selectedCityName = 'All Cities';
  readonly today = this.getTodayIso();
  checkInDate = this.today;
  checkOutDate = this.today;
  selectedGuests = 1;
  sortBy: 'price-asc' | 'price-desc' | 'guests-desc' = 'price-asc';
  bookingConfirmation = '';
  selectedRoomForBooking: RoomCard | null = null;
  isLoadingRooms = false;

  states: StateItem[] = [];
  allCities: CityItem[] = [];
  allRooms: RoomCard[] = [];

  guestOptions: GuestCapacityOption[] = [
    { guestCount: 1, displayName: '1 Guest' },
    { guestCount: 2, displayName: '2 Guests' },
    { guestCount: 3, displayName: '3 Guests' },
    { guestCount: 4, displayName: '4 Guests' },
    { guestCount: 5, displayName: '5 Guests' }
  ];

  constructor(private readonly locationService: LocationService) {}

  ngOnInit(): void {
    this.locationService.getAllStates().subscribe((states) => {
      this.states = states;
    });

    this.locationService.getGuestCapacityOptions().subscribe((options) => {
      this.guestOptions = options;
    });

    this.locationService.getAllCities().subscribe((cities) => {
      this.allCities = cities;
      this.loadAvailableRooms();
    });
  }

  loadAvailableRooms(): void {
    this.isLoadingRooms = true;
    const selectedCityObj = this.allCities.find(
      (c) => c.cityName.toLowerCase() === this.selectedCityName.toLowerCase()
    );

    const checkInIso = this.checkInDate ? `${this.checkInDate}T14:00:00` : undefined;
    const checkOutIso = this.checkOutDate ? `${this.checkOutDate}T11:00:00` : undefined;

    this.locationService
      .getRoomAvailability({
        checkInDate: checkInIso,
        checkOutDate: checkOutIso,
        adults: this.selectedGuests,
        children: 0,
        locationId: selectedCityObj?.cityId
      })
      .subscribe({
        next: (rooms) => {
          this.allRooms = rooms.map((room) => {
            const matchedCity = this.allCities.find((c) => c.cityId === room.locationId);
            return {
              ...room,
              branch: room.branch || matchedCity?.cityName || 'Sainik Welfare',
              state: room.state || matchedCity?.stateName || ''
            };
          });
          this.isLoadingRooms = false;
        },
        error: () => {
          this.allRooms = [];
          this.isLoadingRooms = false;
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
        !room.state ||
        room.state.toLowerCase() === selectedStateObj.stateName.toLowerCase();
      const matchCity =
        this.selectedCityName === 'All Cities' ||
        !room.branch ||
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
    this.selectedCityName = 'All Cities';
    this.loadAvailableRooms();
  }

  onCityChange(value: string): void {
    this.selectedCityName = value;
    this.loadAvailableRooms();
  }

  onGuestsChange(value: string): void {
    this.selectedGuests = Number(value) || 1;
    this.loadAvailableRooms();
  }

  onDateChange(field: 'checkIn' | 'checkOut', value: string): void {
    if (field === 'checkIn') {
      this.checkInDate = value;
    } else {
      this.checkOutDate = value;
    }
    this.loadAvailableRooms();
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
    this.loadAvailableRooms();
  }

  private getTodayIso(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  formatDisplayDate(iso: string): string {
    if (!iso) {
      return 'Select Date';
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
