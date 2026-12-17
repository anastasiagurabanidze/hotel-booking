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
  sortBy = 'default';

  constructor(private hotelService: HotelService) {
    this.hotels = this.hotelService.getHotels();
  }

  get filteredHotels(): Hotel[] {
    const filtered = this.hotels.filter(hotel => {
      const matchesCity = this.selectedCity === 'All' || hotel.city === this.selectedCity;
      const matchesSearch =
        hotel.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        hotel.city.toLowerCase().includes(this.searchText.toLowerCase());
      return matchesCity && matchesSearch;
    });

    if (this.sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.pricePerNight - b.pricePerNight);
    }
    if (this.sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.pricePerNight - a.pricePerNight);
    }

    return filtered;
  }
}
