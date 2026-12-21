import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CreateUserRequest {
  role_Id_FK: string;
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  imageName: string;
  isEnabled: boolean;
  remarks: string;
  userName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'sw_logged_in';
  private readonly createUserUrl = 'https://sainikhmsapi.esdinfra.com/api/Location/CreateUser';

  private readonly validEmail = 'rahul@sainikwelfare.com';
  private readonly validPassword = '123456';

  constructor(private readonly http: HttpClient) {}

  createUser(payload: CreateUserRequest): Observable<unknown> {
    return this.http.post(this.createUserUrl, payload);
  }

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



// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { environment } from '../../environments/environment';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   private readonly apiUrl = environment.apiUrl;

//   private readonly storageKey = 'sw_logged_in';

//   private readonly validEmail = 'rahul@sainikwelfare.com';
//   private readonly validPassword = '123456';

//   constructor(private http: HttpClient) {}

//   isLoggedIn(): boolean {
//     return sessionStorage.getItem(this.storageKey) === 'true';
//   }

//   login(emailOrUsername: string, password: string): boolean {
//     const normalized = emailOrUsername.trim().toLowerCase();
//     const isValidUser = normalized === this.validEmail || normalized === 'rahul';

//     if (isValidUser && password === this.validPassword) {
//       sessionStorage.setItem(this.storageKey, 'true');
//       return true;
//     }

//     return false;
//   }

//   logout(): void {
//     sessionStorage.removeItem(this.storageKey);
//   }
// }
