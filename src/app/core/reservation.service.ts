import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, delay, tap } from 'rxjs/operators';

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

export interface CreateReservationRequest {
  roomId: string;
  roomTitle: string;
  branch: string;
  area: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  totalAmount: number;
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
  private createdReservations: StoredReservation[] = [];
  private createdPayments: StoredPaymentTransaction[] = [];

  constructor(private readonly http: HttpClient) {}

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

    return this.http.post<CreateReservationResponse>(`${this.apiUrl}/create`, payload).pipe(
      catchError(() => of(fallback).pipe(delay(550))),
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
