
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Location {
  id: number;
  name: string;
  rooms: number;
  address: string;
  status: 'Active' | 'Inactive';
  image: string;
}

@Component({
  selector: 'app-locations',
  templateUrl: './locations.component.html',
  styleUrls: ['./locations.component.scss']
})
export class LocationsComponent implements OnInit {

  searchText = '';

  locations: Location[] = [
    {
      id: 1,
      name: 'Delhi',
      rooms: 40,
      address: 'New Delhi, India',
      status: 'Active',
      image: 'assets/images/dehali.png'
    },
    {
      id: 2,
      name: 'Mumbai',
      rooms: 35,
      address: 'Mumbai, India',
      status: 'Active',
      image: 'assets/images/mumbai1.png'
    },
    {
      id: 3,
      name: 'Bangalore',
      rooms: 45,
      address: 'Bangalore, India',
      status: 'Active',
      image: 'assets/images/img6.jpeg'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadLocations();
  }

  // LOAD LOCATIONS FROM LOCAL STORAGE

  loadLocations(): void {

    const savedLocations = localStorage.getItem('sainikLocations');

    if (savedLocations) {

      try {
        const parsedLocations: Location[] = JSON.parse(savedLocations);

        // Merge newly added locations with existing default locations.
        parsedLocations.forEach(savedLocation => {

          const alreadyExists = this.locations.some(
            location => location.id === savedLocation.id
          );

          if (!alreadyExists) {
            this.locations.push(savedLocation);
          }

        });

      } catch (error) {
        console.error('Unable to load saved locations:', error);
      }
    }
  }

  // NAVIGATE TO ADD LOCATION PAGE

  addLocation(): void {
    this.router.navigate(['/admin/locations/add-location']);
  }

  // FILTER LOCATIONS

  get filteredLocations(): Location[] {

    const search = this.searchText.toLowerCase().trim();

    return this.locations.filter(location =>
      location.name.toLowerCase().includes(search) ||
      location.address.toLowerCase().includes(search)
    );
  }

  // TOTAL LOCATIONS

  get totalLocations(): number {
    return this.locations.length;
  }

  // ACTIVE BRANCHES

  get activeBranches(): number {
    return this.locations.filter(
      location => location.status === 'Active'
    ).length;
  }

  // INACTIVE BRANCHES

  get inactiveBranches(): number {
    return this.locations.filter(
      location => location.status === 'Inactive'
    ).length;
  }

  // TOTAL ROOMS

  get totalRooms(): number {
    return this.locations.reduce(
      (total, location) => total + location.rooms, 0
    );
  }

  // SEARCH

  onSearch(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value;
  }

  // VIEW LOCATION

  viewLocation(location: Location): void {

    alert(
      'Location Details\n\n' +
      'Location: ' + location.name + '\n' +
      'Rooms: ' + location.rooms + '\n' +
      'Address: ' + location.address + '\n' +
      'Status: ' + location.status
    );
  }

  // EDIT LOCATION

  editLocation(location: Location): void {
    alert('Edit Location: ' + location.name);
  }

}
