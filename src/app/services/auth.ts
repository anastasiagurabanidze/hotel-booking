import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserEmail: string | null = null;

  login(email: string): void {
    this.currentUserEmail = email;
  }

  logout(): void {
    this.currentUserEmail = null;
  }

  isLoggedIn(): boolean {
    return this.currentUserEmail !== null;
  }

  getUserEmail(): string | null {
    return this.currentUserEmail;
  }
}