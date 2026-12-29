
import { Component } from '@angular/core';
import { Router } from '@angular/router';

type RoomStatus = 'Available' | 'Booked' | 'Maintenance';

interface Room {
  id: number;
  roomNo: string;
  roomType: string;
  location: string;
  price: number;
  status: RoomStatus;
}

@Component({
  selector: 'app-room-management',
  templateUrl: './room-management.component.html',
  styleUrls: ['./room-management.component.scss']
})
export class RoomManagementComponent {

  searchText = '';
  selectedBranch = 'All Branches';

  currentPage = 1;
  pageSize = 5;

  constructor(private router: Router) {}

  rooms: Room[] = [
    { id: 1, roomNo: 'R-101', roomType: 'Standard', location: 'Delhi', price: 2000, status: 'Available' },
    { id: 2, roomNo: 'R-102', roomType: 'Standard', location: 'Delhi', price: 2000, status: 'Available' },
    { id: 3, roomNo: 'R-201', roomType: 'Deluxe', location: 'Mumbai', price: 3000, status: 'Booked' },
    { id: 4, roomNo: 'R-202', roomType: 'Deluxe', location: 'Mumbai', price: 3000, status: 'Available' },
    { id: 5, roomNo: 'R-301', roomType: 'Premium', location: 'Bangalore', price: 4000, status: 'Maintenance' },
    { id: 6, roomNo: 'R-302', roomType: 'Premium', location: 'Bangalore', price: 4000, status: 'Available' },
    { id: 7, roomNo: 'R-103', roomType: 'Standard', location: 'Delhi', price: 2000, status: 'Booked' },
    { id: 8, roomNo: 'R-203', roomType: 'Deluxe', location: 'Mumbai', price: 3000, status: 'Available' }
  ];

  get branches(): string[] {
    return ['All Branches', ...new Set(this.rooms.map(room => room.location))];
  }

  get totalRooms(): number {
    return this.rooms.length;
  }

  get availableRooms(): number {
    return this.rooms.filter(room => room.status === 'Available').length;
  }

  get bookedRooms(): number {
    return this.rooms.filter(room => room.status === 'Booked').length;
  }

  get maintenanceRooms(): number {
    return this.rooms.filter(room => room.status === 'Maintenance').length;
  }

  get filteredRooms(): Room[] {
    const search = this.searchText.toLowerCase().trim();

    return this.rooms.filter(room => {
      const matchesSearch =
        room.roomNo.toLowerCase().includes(search) ||
        room.roomType.toLowerCase().includes(search) ||
        room.location.toLowerCase().includes(search);

      const matchesBranch =
        this.selectedBranch === 'All Branches' ||
        room.location === this.selectedBranch;

      return matchesSearch && matchesBranch;
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredRooms.length / this.pageSize));
  }

  get paginatedRooms(): Room[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredRooms.slice(start, start + this.pageSize);
  }

  get startEntry(): number {
    return this.filteredRooms.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endEntry(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredRooms.length);
  }

  onSearch(value: string): void {
    this.searchText = value;
    this.currentPage = 1;
  }

  onBranchChange(value: string): void {
    this.selectedBranch = value;
    this.currentPage = 1;
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  // Navigate to Add Room component
  addRoom(): void {
    this.router.navigate(['/admin/room-management/add-room']);
  }

  viewRoom(room: Room): void {
    alert(
      'Room Details\n\n' +
      'Room Number: ' + room.roomNo + '\n' +
      'Room Type: ' + room.roomType + '\n' +
      'Location: ' + room.location + '\n' +
      'Price / Night: ₹' + room.price + '\n' +
      'Status: ' + room.status
    );
  }

  editRoom(room: Room): void {
    alert('Edit Room: ' + room.roomNo);
  }

  deleteRoom(room: Room): void {
    if (confirm('Are you sure you want to delete ' + room.roomNo + '?')) {
      this.rooms = this.rooms.filter(item => item.id !== room.id);

      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages;
      }
    }
  }
}
