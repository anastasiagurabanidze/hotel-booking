import { Injectable } from '@angular/core';

export interface Hotel {
  id: number;
  name: string;
  city: string;
  pricePerNight: number;
  rating: number;
  available: boolean;
  description: string;
  image: string;
}

export interface BookingRecord {
  id: number;
  userEmail: string;
  hotelId: number;
  hotelName: string;
  pricePerNight: number;
  guestName: string;
  nights: number;
  guests: number;
  totalPrice: number;
}

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private hotels: Hotel[] = [
    {
      id: 1,
      name: 'EasySet Grand Hotel',
      city: 'Tbilisi',
      pricePerNight: 95,
      rating: 4.8,
      available: true,
      description: 'Central hotel with breakfast included, Wi-Fi, and easy city access.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'
    },
    {
      id: 2,
      name: 'Seaside Breeze Resort',
      city: 'Batumi',
      pricePerNight: 120,
      rating: 4.6,
      available: true,
      description: 'Relaxing coastal rooms near the beach promenade and rooftop lounge.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'
    },
    {
      id: 3,
      name: 'Mountain Pine Lodge',
      city: 'Gudauri',
      pricePerNight: 140,
      rating: 4.9,
      available: false,
      description: 'Cozy mountain stay with warm interiors and great scenic views.',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800'
    },
    {
      id: 4,
      name: 'Old Town Boutique Stay',
      city: 'Tbilisi',
      pricePerNight: 75,
      rating: 4.5,
      available: true,
      description: 'Compact, budget-friendly rooms in a quiet historic neighborhood.',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800'
    }
  ];

  private bookings: BookingRecord[] = [];
  private nextBookingId = 1;

  getHotels(): Hotel[] {
    return this.hotels;
  }

  getHotelById(id: number): Hotel | undefined {
    return this.hotels.find(h => h.id === id);
  }

  getBookingsByUser(userEmail: string): BookingRecord[] {
    return this.bookings.filter(b => b.userEmail === userEmail);
  }

  addBooking(booking: Omit<BookingRecord, 'id'>): BookingRecord {
    const created: BookingRecord = {
      ...booking,
      id: this.nextBookingId++
    };
    this.bookings.push(created);
    return created;
  }

  addNightToBooking(bookingId: number): void {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (!booking) return;
    booking.nights += 1;
    booking.totalPrice = this.calculatePrice(booking.pricePerNight, booking.nights, booking.guests);
  }

  changeBookingGuests(bookingId: number, delta: number): void {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (!booking) return;
    const nextGuests = Math.min(6, Math.max(1, booking.guests + delta));
    booking.guests = nextGuests;
    booking.totalPrice = this.calculatePrice(booking.pricePerNight, booking.nights, booking.guests);
  }

  removeBooking(bookingId: number): void {
    this.bookings = this.bookings.filter(b => b.id !== bookingId);
  }

  private calculatePrice(pricePerNight: number, nights: number, guests: number): number {
    const extraGuestFee = guests > 1 ? (guests - 1) * 25 : 0;
    return (pricePerNight + extraGuestFee) * nights;
  }
}
