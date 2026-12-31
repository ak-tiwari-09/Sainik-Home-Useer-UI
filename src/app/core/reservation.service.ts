import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, delay, map, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export interface CancelReservationRequest {
  bookingId: string;
  reason: string;
  notes?: string;
}

export interface CancelReservationResponse {
  success: boolean;
  bookingId: string;
  status: 'Cancelled';
  message: string;
}

export interface CreateBookingApiPayload {
  guestProfileId: number;
  locationId: number;
  roomId: number;
  roomTypeId: number;
  categoryId: number;
  checkInDateTime: string;
  checkOutDateTime: string;
  adults: number;
  children: number;
  specialRequest: string;
  userId: string;
}

export interface CreateReservationRequest {
  roomId: string;
  roomNumericId: number;
  locationId: number;
  roomTypeId: number;
  categoryId: number;
  roomTitle: string;
  branch: string;
  area: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  adults: number;
  children: number;
  pricePerNight: number;
  totalAmount: number;
  guestProfileId: number;
  userId?: string;
  guestName: string;
  serviceId: string;
  phone: string;
  email: string;
  paymentMethod: string;
  specialRequests?: string;
  imageUrl: string;
}

export interface CreateReservationResponse {
  success: boolean;
  bookingId: string;
  invoiceNumber: string;
  transactionId: string;
  status: 'Upcoming';
  message: string;
  reservation: StoredReservation;
  payment: StoredPaymentTransaction;
}

export interface ApiBookingItem {
  guestId: number;
  bookingId: number;
  bookingNumber: string;
  guestName: string;
  checkInDateTime: string;
  checkOutDateTime: string;
  totalAmount: number;
  adults: number;
  children: number;
  bookingStatus: string;
  isPrimary: boolean;
}

export interface BookingDetailsApiResponse {
  bookingId: number;
  bookingNumber: string;
  roomType: string;
  branch: string;
  checkInDateTime: string;
  checkOutDateTime: string;
  nights: number;
  guests: number;
  totalAmount: number;
  bookingStatus: string;
}

export interface StoredPaymentTransaction {
  date: string;
  bookingId: string;
  roomDetails: string;
  amount: number;
  methodLabel: string;
  methodType: 'upi' | 'visa' | 'netbanking' | 'wallet' | 'mastercard';
  status: 'Paid' | 'Pending';
  monthsAgo: number;
  invoiceNumber: string;
}

export interface StoredReservation {
  bookingId: string;
  roomTitle: string;
  branch: string;
  dateRange: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  totalAmount: number;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  tab: 'upcoming' | 'past' | 'cancelled';
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private readonly apiUrl = '/api/reservations';
  private readonly createBookingUrl = 'https://sainikhmsapi.esdinfra.com/api/Location/CreateBooking';
  private readonly upcomingBookingsUrl = 'https://sainikhmsapi.esdinfra.com/api/Location/bookings/GetAllupcoming';
  private readonly completedBookingsUrl = 'https://sainikhmsapi.esdinfra.com/api/Location/bookings/GetAllcompleted';
  private createdReservations: StoredReservation[] = [];
  private createdPayments: StoredPaymentTransaction[] = [];

  constructor(private readonly http: HttpClient) {}


  // Upcoming 
  getUpcomingBookings(): Observable<ApiBookingItem[]> {
    return this.http.get<ApiBookingItem[]>(this.upcomingBookingsUrl).pipe(
      map((res) => (Array.isArray(res) ? res : [])),
      catchError(() => of([]))
    );
  }

  // Completed
  // getCompletedBookings(): Observable<ApiBookingItem[]> {
  //   return this.http.get<ApiBookingItem[]>(this.completedBookingsUrl).pipe(
  //     map((res) => (Array.isArray(res) ? res : [])),
  //     catchError(() => of([]))
  //   );
  // }
    // Completed Bookings
  getCompletedBookings() {
    return this.http.get<ApiBookingItem[]>(
      `${environment.apiUrl}api/Location/bookings/GetAllcompleted`
    );
  }
  

  getBookingDetails(bookingId: number): Observable<BookingDetailsApiResponse | null> {
    return this.http
      .get<BookingDetailsApiResponse>(`https://sainikhmsapi.esdinfra.com/api/Location/bookings/${bookingId}/Bookingdetails`)
      .pipe(catchError(() => of(null)));
  }

  getGuestBookings(guestId: number = 1): Observable<ApiBookingItem[]> {
    return this.http
      .get<ApiBookingItem[]>(`https://sainikhmsapi.esdinfra.com/api/Location/guests/${guestId}/bookings`)
      .pipe(
        map((res) => (Array.isArray(res) ? res : [])),
        catchError(() => of([]))
      );
  }

  getCreatedReservations(): StoredReservation[] {
    return this.createdReservations;
  }

  getCreatedPayments(): StoredPaymentTransaction[] {
    return this.createdPayments;
  }

  createReservation(payload: CreateReservationRequest): Observable<CreateReservationResponse> {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const generatedId = `SNW-${year}${suffix}`;
    const invoiceNumber = `INV-${year}-${suffix}`;
    const transactionId = `TXN-${year}${suffix}`;
    const dateRange = `${this.formatShortDate(payload.checkIn)} – ${this.formatShortDate(payload.checkOut)}`;
    const todayFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    const newItem: StoredReservation = {
      bookingId: generatedId,
      roomTitle: payload.roomTitle,
      branch: `${payload.branch} (${payload.area})`,
      dateRange,
      nights: payload.nights,
      guests: payload.guests,
      pricePerNight: payload.pricePerNight,
      totalAmount: payload.totalAmount,
      status: 'Upcoming',
      tab: 'upcoming',
      imageUrl: payload.imageUrl
    };

    const methodMap: Record<string, { label: string; type: StoredPaymentTransaction['methodType'] }> = {
      'UPI': { label: 'UPI', type: 'upi' },
      'Credit / Debit Card': { label: 'Card', type: 'visa' },
      'Net Banking': { label: 'Net Banking', type: 'netbanking' },
      'Pay at Guest House': { label: 'Pay at Desk', type: 'wallet' }
    };
    const mappedMethod = methodMap[payload.paymentMethod] || { label: payload.paymentMethod, type: 'upi' };

    const newPayment: StoredPaymentTransaction = {
      date: todayFormatted,
      bookingId: generatedId,
      roomDetails: `${payload.roomTitle} – ${payload.branch}`,
      amount: payload.totalAmount,
      methodLabel: mappedMethod.label,
      methodType: mappedMethod.type,
      status: payload.paymentMethod === 'Pay at Guest House' ? 'Pending' : 'Paid',
      monthsAgo: 0,
      invoiceNumber
    };

    const fallback: CreateReservationResponse = {
      success: true,
      bookingId: generatedId,
      invoiceNumber,
      transactionId,
      status: 'Upcoming',
      message: `Booking ${generatedId} confirmed for ${payload.roomTitle} at ${payload.branch}, ${payload.area}.`,
      reservation: newItem,
      payment: newPayment
    };

    const apiPayload: CreateBookingApiPayload = {
      guestProfileId: payload.guestProfileId,
      locationId: payload.locationId,
      roomId: payload.roomNumericId,
      roomTypeId: payload.roomTypeId,
      categoryId: payload.categoryId,
      checkInDateTime: this.toIsoDateTime(payload.checkIn, '14:00:00'),
      checkOutDateTime: this.toIsoDateTime(
        payload.checkOut && payload.checkOut > payload.checkIn ? payload.checkOut : payload.checkIn,
        payload.checkOut && payload.checkOut > payload.checkIn ? '11:00:00' : '23:00:00'
      ),
      adults: payload.adults,
      children: payload.children,
      specialRequest: payload.specialRequests || '',
      userId: payload.userId || payload.serviceId
    };

    const token = sessionStorage.getItem('sw_access_token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http.post<Record<string, unknown>>(this.createBookingUrl, apiPayload, { headers }).pipe(
      map((apiRes) => {
        const apiBookingId =
          (apiRes && typeof apiRes['bookingNumber'] === 'string' && apiRes['bookingNumber']) ||
          (apiRes && typeof apiRes['bookingId'] === 'string' && apiRes['bookingId']) ||
          (apiRes && typeof apiRes['bookingId'] === 'number' && `BK${String(apiRes['bookingId']).padStart(8, '0')}`) ||
          generatedId;
        const reservationCopy: StoredReservation = { ...newItem, bookingId: apiBookingId };
        const paymentCopy: StoredPaymentTransaction = { ...newPayment, bookingId: apiBookingId };
        return {
          success: true,
          bookingId: apiBookingId,
          invoiceNumber,
          transactionId,
          status: 'Upcoming' as const,
          message: `Booking ${apiBookingId} confirmed for ${payload.roomTitle} at ${payload.branch}.`,
          reservation: reservationCopy,
          payment: paymentCopy
        };
      }),
      catchError((err) => {
        if (err?.status === 0) {
          return of(fallback).pipe(delay(550));
        }
        return throwError(() => err);
      }),
      tap((res) => {
        if (res?.reservation) {
          this.createdReservations = [res.reservation, ...this.createdReservations];
        }
        if (res?.payment) {
          this.createdPayments = [res.payment, ...this.createdPayments];
        }
      })
    );
  }

  private toIsoDateTime(dateStr: string, timePart: string = '14:00:00'): string {
    if (!dateStr) {
      return new Date().toISOString();
    }
    const parsed = new Date(`${dateStr}T${timePart}.000Z`);
    return isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
  }

  cancelReservation(payload: CancelReservationRequest): Observable<CancelReservationResponse> {
    return this.http.post<CancelReservationResponse>(`${this.apiUrl}/cancel`, payload).pipe(
      catchError(() =>
        of({
          success: true,
          bookingId: payload.bookingId,
          status: 'Cancelled' as const,
          message: `Reservation ${payload.bookingId} has been cancelled successfully.`
        }).pipe(delay(550))
      )
    );
  }

  private formatShortDate(iso: string): string {
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) {
      return iso;
    }
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }
}
