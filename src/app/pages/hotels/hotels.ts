import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Hotel, HotelService } from '../../services/hotel';

@Component({
  selector: 'app-hotels',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css'
})
export class Hotels {
  hotels: Hotel[] = [];
  selectedCity = 'All';
  searchText = '';

  constructor(private hotelService: HotelService) {
    this.hotels = this.hotelService.getHotels();
  }

  get filteredHotels(): Hotel[] {
    return this.hotels.filter(hotel => {
      const matchesCity = this.selectedCity === 'All' || hotel.city === this.selectedCity;
      const matchesSearch =
        hotel.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        hotel.city.toLowerCase().includes(this.searchText.toLowerCase());
      return matchesCity && matchesSearch;
    });
  }
}