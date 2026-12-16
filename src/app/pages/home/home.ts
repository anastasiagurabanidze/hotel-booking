import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Hotel, HotelService } from '../../services/hotel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  featuredHotels: Hotel[] = [];

  constructor(private hotelService: HotelService) {
    this.featuredHotels = this.hotelService.getHotels().slice(0, 2);
  }
}