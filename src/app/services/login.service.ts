import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private isLoggedIn = false;
  private currentUser = {
    name: 'Admin User',
    role: 'Lead Architect',
    email: 'admin@example.com'
  };

  constructor() { }

  login(email: string): boolean {
    this.isLoggedIn = true;
    this.currentUser.email = email;
    return true;
  }

  logout(): void {
    this.isLoggedIn = false;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn;
  }
}
