import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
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

export interface GuestCapacityOption {
  guestCount: number;
  displayName: string;
}

export interface UserProfileApiResponse {
  userId: string;
  firstName: string;
  lastName: string;
  fullName: string;
  userName: string;
  email: string;
  mobileNumber: string;
  imageName: string;
  profileId: number;
  categoryId: number;
  categoryName: string;
  rank: string | null;
  serviceNumber: string | null;
  addressLine: string;
  cityId: number;
  cityName: string;
  stateId: number;
  stateName: string;
  pincode: string;
}

export interface SupportInquiryItem {
  supportInquiryId: number;
  userId: string | null;
  subject: string;
  message: string;
  status: string;
  createdDate: string;
  modifiedDate: string | null;
}

export interface RoomAvailabilityQuery {
  checkInDate?: string;
  checkOutDate?: string;
  adults?: number;
  children?: number;
  locationId?: number;
}

export interface AvailableRoomItem {
  id: string;
  roomNumericId: number;
  roomNumber: string;
  floorNo: string;
  locationId: number;
  roomTypeId: number;
  categoryId: number;
  typeCode: string;
  billingUnit: string;
  availableRoomCount: number;
  title: string;
  description: string;
  state: string;
  branch: string;
  guests: number;
  maxAdults: number;
  maxChildren: number;
  wifiLabel: string;
  acLabel: string;
  pricePerNight: number;
  available: boolean;
  imageUrl: string;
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

  private readonly fallbackGuestOptions: GuestCapacityOption[] = [
    { guestCount: 1, displayName: '1 Guest' },
    { guestCount: 2, displayName: '2 Guests' },
    { guestCount: 3, displayName: '3 Guests' },
    { guestCount: 4, displayName: '4 Guests' },
    { guestCount: 5, displayName: '5 Guests' }
  ];

  constructor(private readonly http: HttpClient) {}

  getGuestCapacityOptions(): Observable<GuestCapacityOption[]> {
    return this.http.get<GuestCapacityOption[]>(`${this.baseUrl}/guest-capacity-options`).pipe(
      map((list) => (Array.isArray(list) && list.length > 0 ? list : this.fallbackGuestOptions)),
      catchError(() => of(this.fallbackGuestOptions))
    );
  }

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

  getUserProfile(userId: string): Observable<UserProfileApiResponse | null> {
    const token = sessionStorage.getItem('sw_access_token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http
      .get<UserProfileApiResponse>(`${this.baseUrl}/profile/${encodeURIComponent(userId)}`, { headers })
      .pipe(catchError(() => of(null)));
  }

  getSupportInquiries(): Observable<SupportInquiryItem[]> {
    const token = sessionStorage.getItem('sw_access_token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http
      .get<SupportInquiryItem[]>(`${this.baseUrl}/support-inquiries`, { headers })
      .pipe(
        map((res) => (Array.isArray(res) ? res : [])),
        catchError(() => of([]))
      );
  }

  createSupportInquiry(payload: { subject: string; message: string }): Observable<unknown> {
    const token = sessionStorage.getItem('sw_access_token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http.post(`${this.baseUrl}/support-inquiries`, payload, { headers });
  }

  getRoomAvailability(query: RoomAvailabilityQuery): Observable<AvailableRoomItem[]> {
    let params = new HttpParams()
      .set('adults', String(query.adults ?? 1))
      .set('children', String(query.children ?? 0));

    if (query.checkInDate) {
      params = params.set('checkInDate', query.checkInDate);
    }
    if (query.checkOutDate) {
      params = params.set('checkOutDate', query.checkOutDate);
    }
    if (query.locationId && query.locationId > 0) {
      params = params.set('locationId', String(query.locationId));
    }

    return this.http.get<unknown>(`${this.baseUrl}/availability/room-types`, { params }).pipe(
      map((res) => {
        const rawList = Array.isArray(res)
          ? res
          : (res as Record<string, unknown>)?.['data'] && Array.isArray((res as Record<string, unknown>)['data'])
            ? ((res as Record<string, unknown>)['data'] as unknown[])
            : [];

        const defaultImages = [
          'assets/images/Hotel-room.png',
          'assets/images/room-3.png',
          'assets/images/room-1.png'
        ];

        return rawList.map((item, idx) => {
          const r = item as Record<string, unknown>;
          const roomTypeId = Number(r['roomTypeId'] ?? idx + 1);
          const roomId = Number(r['roomId'] ?? r['id'] ?? roomTypeId);
          const roomNumber = String(r['roomNumber'] ?? roomId);
          const floorNo = String(r['floorNo'] ?? '1');
          const locationId = Number(r['locationId'] ?? r['cityId'] ?? query.locationId ?? 1);
          const categoryId = Number(r['categoryId'] ?? 1);
          const typeCode = String(r['typeCode'] ?? '');
          const billingUnit = String(r['billingUnit'] ?? 'NIGHT');
          const availableRoomCount =
            r['availableRoomCount'] !== undefined ? Number(r['availableRoomCount']) : 1;
          const title = String(
            r['typeName'] ??
              r['roomTypeName'] ??
              r['roomName'] ??
              r['roomTitle'] ??
              r['title'] ??
              r['categoryName'] ??
              `Room #${roomNumber}`
          );
          const description = String(r['description'] ?? 'Comfortable Sainik Welfare guest house room.');
          const branch = String(r['cityName'] ?? r['locationName'] ?? r['branch'] ?? '');
          const state = String(r['stateName'] ?? r['state'] ?? '');
          const guests = Number(r['capacity'] ?? r['maxGuests'] ?? r['maxAdults'] ?? r['adults'] ?? query.adults ?? 2);
          const maxAdults = Number(r['maxAdults'] ?? guests);
          const maxChildren = Number(r['maxChildren'] ?? 0);
          const pricePerNight = Number(r['pricePerNight'] ?? r['tariff'] ?? r['price'] ?? r['rate'] ?? 2500);
          const available =
            r['isAvailable'] !== false &&
            r['available'] !== false &&
            availableRoomCount > 0;
          const img = r['imageUrl'] ?? r['imagePath'];
          const imageUrl =
            typeof img === 'string' && img.trim().length > 0
              ? img
              : defaultImages[idx % defaultImages.length];

          return {
            id: String(roomTypeId || roomId),
            roomNumericId: roomId,
            roomNumber,
            floorNo,
            locationId,
            roomTypeId,
            categoryId,
            typeCode,
            billingUnit,
            availableRoomCount,
            title,
            description,
            state,
            branch,
            guests,
            maxAdults,
            maxChildren,
            wifiLabel: 'Free WiFi',
            acLabel: 'AC',
            pricePerNight,
            available,
            imageUrl
          };
        });
      }),
      catchError(() => of([]))
    );
  }
}
