import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest } from '../../models';

const TOKEN_KEY = 'ims_auth_token';
const ROLE_KEY = 'ims_auth_role';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly isAuthenticated = signal(!!localStorage.getItem(TOKEN_KEY));
  readonly role = signal(localStorage.getItem(ROLE_KEY) ?? 'User');

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    if (environment.useMockApi) {
      const mock: AuthResponse = {
        token: 'mock-jwt-token',
        expiresAt: new Date(Date.now() + 3600000).toISOString(),
        role: 'Admin',
      };
      return of(mock).pipe(tap((res) => this.persistSession(res)));
    }
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(tap((res) => {
      console.log(res)
      console.log(credentials)
      this.persistSession(res)
  }));
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    this.isAuthenticated.set(false);
    this.role.set('User');
    this.router.navigate(['/login']);
  }

  hasRole(required: string | string[]): boolean {
    const current = this.role();
    const roles = Array.isArray(required) ? required : [required];
    return roles.includes(current) || current === 'Admin';
  }

  private persistSession(response: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(ROLE_KEY, response.role);
    this.isAuthenticated.set(true);
    this.role.set(response.role);
  }
}
