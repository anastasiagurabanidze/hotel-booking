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
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'
    },
    {
      id: 3,
      name: 'Mountain Pine Lodge',
      city: 'Gudauri',
      pricePerNight: 140,
      rating: 4.9,
      available: false,
      description: 'Cozy mountain stay with warm interiors and great scenic views.',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800'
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

  getHotels(): Hotel[] {
    return this.hotels;
  }

  getHotelById(id: number): Hotel | undefined {
    return this.hotels.find(h => h.id === id);
  }
}