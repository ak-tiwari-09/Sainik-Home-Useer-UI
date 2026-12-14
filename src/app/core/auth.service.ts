import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'sw_logged_in';

  private readonly validEmail = 'rahul@sainikwelfare.com';
  private readonly validPassword = '123456';

  isLoggedIn(): boolean {
    return sessionStorage.getItem(this.storageKey) === 'true';
  }

  login(emailOrUsername: string, password: string): boolean {
    const normalized = emailOrUsername.trim().toLowerCase();
    const isValidUser = normalized === this.validEmail || normalized === 'rahul';

    if (isValidUser && password === this.validPassword) {
      sessionStorage.setItem(this.storageKey, 'true');
      return true;
    }

    return false;
  }

  logout(): void {
    sessionStorage.removeItem(this.storageKey);
  }
}
