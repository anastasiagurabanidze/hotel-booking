import { Injectable } from '@angular/core';

export interface BookingItem {
  hotelName: string;
  guestName: string;
  nights: number;
  totalPrice: number;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookings: BookingItem[] = [];

  addBooking(item: BookingItem): void {
    this.bookings.push(item);
  }

  getBookings(): BookingItem[] {
    return this.bookings;
  }
}