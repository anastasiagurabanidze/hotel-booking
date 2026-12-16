import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Hotels } from './pages/hotels/hotels';
import { HotelDetails } from './pages/hotel-details/hotel-details';
import { Booking } from './pages/booking/booking';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'hotels', component: Hotels },
  { path: 'hotels/:id', component: HotelDetails },
  { path: 'booking', component: Booking },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' }
];