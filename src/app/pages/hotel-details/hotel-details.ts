import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Hotel, HotelService } from '../../services/hotel';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './hotel-details.html',
  styleUrl: './hotel-details.css'
})
export class HotelDetails {
  hotel?: Hotel;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.hotel = this.hotelService.getHotelById(id);
  }
}