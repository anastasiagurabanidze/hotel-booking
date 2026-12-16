import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hotel, HotelService } from '../../services/hotel';
import { BookingService } from '../../services/booking';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {
  hotels: Hotel[] = [];
  confirmationMessage = '';

  bookingForm = new FormGroup({
    hotelId: new FormControl(1, [Validators.required]),
    guestName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    nights: new FormControl(2, [Validators.required, Validators.min(1), Validators.max(30)])
  });

  constructor(
    private hotelService: HotelService,
    public bookingService: BookingService,
    private route: ActivatedRoute
  ) {
    this.hotels = this.hotelService.getHotels();
    const queryHotelId = Number(this.route.snapshot.queryParamMap.get('hotelId'));
    if (queryHotelId) {
      this.bookingForm.patchValue({ hotelId: queryHotelId });
    }
  }

  get selectedHotel(): Hotel | undefined {
    const id = Number(this.bookingForm.value.hotelId);
    return this.hotelService.getHotelById(id);
  }

  get totalPrice(): number {
    const nights = Number(this.bookingForm.value.nights) || 0;
    const price = this.selectedHotel ? this.selectedHotel.pricePerNight : 0;
    return nights * price;
  }

  onSubmit(): void {
    if (this.bookingForm.invalid || !this.selectedHotel) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    const guestName = this.bookingForm.value.guestName!;
    const nights = Number(this.bookingForm.value.nights!);

    this.bookingService.addBooking({
      hotelName: this.selectedHotel.name,
      guestName,
      nights,
      totalPrice: this.totalPrice
    });

    this.confirmationMessage = `Booking confirmed for ${guestName} at ${this.selectedHotel.name} ($${this.totalPrice}).`;
    this.bookingForm.reset({
      hotelId: this.selectedHotel.id,
      guestName: '',
      nights: 1
    });
  }
}
