import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface StateItem {
  stateId: number;
  stateName: string;
  isActive: boolean;
}

export interface CityItem {
  cityId: number;
  cityName: string;
  stateId: number;
  stateName: string;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private readonly baseUrl = 'https://sainikhmsapi.esdinfra.com/api/Location';

  private readonly fallbackStates: StateItem[] = [
    { stateId: 1, stateName: 'Karnataka', isActive: true },
    { stateId: 2, stateName: 'Delhi', isActive: true },
    { stateId: 3, stateName: 'Maharashtra', isActive: true },
    { stateId: 4, stateName: 'Goa', isActive: true },
    { stateId: 5, stateName: 'Tamil Nadu', isActive: true }
  ];

  private readonly fallbackCities: CityItem[] = [
    { cityId: 1, cityName: 'Bengaluru', stateId: 1, stateName: 'Karnataka', isActive: true },
    { cityId: 2, cityName: 'New Delhi', stateId: 2, stateName: 'Delhi', isActive: true },
    { cityId: 3, cityName: 'Mumbai', stateId: 3, stateName: 'Maharashtra', isActive: true },
    { cityId: 4, cityName: 'Panaji', stateId: 4, stateName: 'Goa', isActive: true },
    { cityId: 5, cityName: 'Chennai', stateId: 5, stateName: 'Tamil Nadu', isActive: true }
  ];

  constructor(private readonly http: HttpClient) {}

  getAllStates(): Observable<StateItem[]> {
    return this.http.get<StateItem[]>(`${this.baseUrl}/GetAllStates`).pipe(
      map((list) => (Array.isArray(list) ? list.filter((s) => s.isActive !== false) : this.fallbackStates)),
      catchError(() => of(this.fallbackStates))
    );
  }

  getAllCities(): Observable<CityItem[]> {
    return this.http.get<CityItem[]>(`${this.baseUrl}/GetAllCities`).pipe(
      map((list) => (Array.isArray(list) ? list.filter((c) => c.isActive !== false) : this.fallbackCities)),
      catchError(() => of(this.fallbackCities))
    );
  }
}
