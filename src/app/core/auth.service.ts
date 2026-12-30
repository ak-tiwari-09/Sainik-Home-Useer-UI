import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';

export interface TokenResponse {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
}

export interface RegisterRequest {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  userId: string;
  confirmPassword: string;
  phonenumber: string;
}

export interface ResetPasswordRequest {
  username: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  success?: boolean;
  message?: string;
  data?: {
    message?: string;
    isSuccess?: boolean;
    errors?: unknown;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'sw_logged_in';
  private readonly tokenKey = 'sw_access_token';
  private readonly userKey = 'sw_username';
  private readonly userIdKey = 'sw_user_id';
  private readonly displayNameKey = 'sw_display_name';
  private readonly roleKey = 'sw_user_role';
  private readonly registerUrl = 'https://sainikhmsapi.esdinfra.com/api/Authentication/Register';
  private readonly resetPasswordUrl = 'https://sainikhmsapi.esdinfra.com/api/Authentication/ResetPassword';
  private readonly changePasswordUrl = 'https://sainikhmsapi.esdinfra.com/api/Authentication/ChangePassword';
  private readonly logoutUrl = 'https://sainikhmsapi.esdinfra.com/api/Authentication/Logout';
  private readonly tokenUrl = 'https://sainikhmsapi.esdinfra.com/connect/token';

  constructor(private readonly http: HttpClient) { }

  registerUser(payload: RegisterRequest): Observable<unknown> {
    return this.http.post(this.registerUrl, payload);
  }

  resetPassword(payload: ResetPasswordRequest): Observable<unknown> {
    return this.http.post(this.resetPasswordUrl, payload);
  }

  changePassword(payload: ChangePasswordRequest): Observable<ChangePasswordResponse> {
    const token = this.getToken();
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;
    return this.http.put<ChangePasswordResponse>(this.changePasswordUrl, payload, { headers });
  }

  loginWithApi(username: string, password: string): Observable<TokenResponse> {
    const body = new HttpParams()
      .set('client_id', 'Global_spa')
      .set('grant_type', 'phone_number_token')
      .set('username', username.trim())
      .set('password', password)
      .set('role', 'Sainik');

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    return this.http.post<TokenResponse>(this.tokenUrl, body.toString(), { headers }).pipe(
      tap((res) => {
        sessionStorage.setItem(this.storageKey, 'true');
        sessionStorage.setItem(this.userKey, username.trim());

        let displayName = username.trim();
        let role = 'Sainik';

        if (res?.access_token) {
          sessionStorage.setItem(this.tokenKey, res.access_token);
          const claims = this.decodeJwtPayload(res.access_token);
          if (claims) {
            const claimName =
              claims['name'] ||
              claims['given_name'] ||
              claims['unique_name'] ||
              claims['preferred_username'] ||
              claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
            if (typeof claimName === 'string' && claimName.trim()) {
              displayName = claimName.trim();
            }

            const claimRole =
              claims['role'] ||
              claims['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
            if (typeof claimRole === 'string' && claimRole.trim()) {
              role = claimRole.trim();
            }

            const claimUserId =
              claims['sub'] ||
              claims['userId'] ||
              claims['id'] ||
              claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
            if (typeof claimUserId === 'string' && claimUserId.trim()) {
              sessionStorage.setItem(this.userIdKey, claimUserId.trim());
            }
          }
        }

        sessionStorage.setItem(this.displayNameKey, displayName);
        sessionStorage.setItem(this.roleKey, role);
      })
    );
  }

  private decodeJwtPayload(token: string): Record<string, unknown> | null {
    try {
      const parts = token.split('.');
      if (parts.length < 2) {
        return null;
      }
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
      return JSON.parse(atob(padded)) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  getDisplayName(): string {
    return sessionStorage.getItem(this.displayNameKey) || sessionStorage.getItem(this.userKey) || 'User';
  }

  getUsername(): string {
    return sessionStorage.getItem(this.userKey) || '';
  }

  getUserId(): string {
    return sessionStorage.getItem(this.userIdKey) || '2c4886d1-54ca-4576-a4a1-3f4bb95e9604';
  }

  getUserRole(): string {
    return sessionStorage.getItem(this.roleKey) || 'Sainik';
  }

  isLoggedIn(): boolean {
    return sessionStorage.getItem(this.storageKey) === 'true';
  }

  logoutApi(): Observable<unknown> {
    const token = this.getToken();
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http.post(this.logoutUrl, {}, { headers }).pipe(
      catchError(() => of(null)),
      finalize(() => this.logout())
    );
  }

  logout(): void {
    sessionStorage.removeItem(this.storageKey);
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.userKey);
    sessionStorage.removeItem(this.displayNameKey);
    sessionStorage.removeItem(this.roleKey);
    sessionStorage.removeItem(this.userIdKey);
  }
}
