import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookingRecord, Hotel, HotelService } from '../../services/hotel';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking implements OnInit {
  private fb = inject(FormBuilder);
  private hotelService = inject(HotelService);
  private route = inject(ActivatedRoute);
  auth = inject(AuthService);

  hotels: Hotel[] = this.hotelService.getHotels();
  guestOptions = [1, 2, 3, 4, 5, 6];
  message = '';
  errorMsg = '';
  isConfirmed = false;
  lockedHotel = false;

  form = this.fb.group({
    hotelId: [this.hotels[0]?.id ?? 1, Validators.required],
    guestName: ['', [Validators.required, Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/)]],
    nights: [1, [Validators.required, Validators.min(1)]],
    guests: [1, [Validators.required, Validators.min(1), Validators.max(6)]]
  });

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = Number(params['hotelId']);
      if (id && this.hotels.some(h => h.id === id)) {
        this.form.patchValue({ hotelId: id });
        this.lockedHotel = true;
      } else {
        this.lockedHotel = false;
      }
    });
  }

  get selectedHotel(): Hotel | undefined {
    const id = Number(this.form.value.hotelId);
    return this.hotels.find(h => h.id === id);
  }

  get extraGuestFee(): number {
    const guests = Number(this.form.value.guests) || 1;
    return guests > 1 ? (guests - 1) * 25 : 0;
  }

  get totalPrice(): number {
    const nights = Number(this.form.value.nights) || 0;
    const base = this.selectedHotel?.pricePerNight ?? 0;
    return (base + this.extraGuestFee) * nights;
  }

  get userBookings(): BookingRecord[] {
    const email = this.auth.getUserEmail();
    if (!email) return [];
    return this.hotelService.getBookingsByUser(email);
  }

  onNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, '');
    if (cleaned !== input.value) {
      input.value = cleaned;
      this.form.controls.guestName.setValue(cleaned);
    }
  }

  submit(): void {
    this.message = '';
    this.errorMsg = '';

    const email = this.auth.getUserEmail();
    if (!email) {
      this.errorMsg = 'Please log in before confirming a booking.';
      return;
    }

    const hotel = this.selectedHotel;
    if (!hotel || !hotel.available) {
      this.errorMsg = 'No free rooms available for this hotel.';
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMsg = 'Please enter a valid name using letters only.';
      return;
    }

    const guestName = (this.form.value.guestName || '').trim();
    const nights = Number(this.form.value.nights);
    const guests = Number(this.form.value.guests);

    this.hotelService.addBooking({
      userEmail: email,
      hotelId: hotel.id,
      hotelName: hotel.name,
      pricePerNight: hotel.pricePerNight,
      guestName,
      nights,
      guests,
      totalPrice: this.totalPrice
    });

    this.message = `Booking confirmed for ${guestName} at ${hotel.name} ($${this.totalPrice}).`;
    this.isConfirmed = true;
  }

  addMore(): void {
    this.isConfirmed = false;
    this.message = '';
    this.errorMsg = '';
    this.form.patchValue({
      guestName: '',
      nights: 1,
      guests: 1
    });
  }

  addNight(bookingId: number): void {
    this.hotelService.addNightToBooking(bookingId);
    this.message = 'Added 1 night and updated the total price.';
  }

  updateGuests(bookingId: number, delta: number): void {
    this.hotelService.changeBookingGuests(bookingId, delta);
    this.message = 'Updated guest count and total price.';
  }

  cancelBooking(bookingId: number): void {
    this.hotelService.removeBooking(bookingId);
    this.message = 'Booking canceled.';
  }
}
