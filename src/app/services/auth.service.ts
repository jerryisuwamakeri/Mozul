import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private TOKEN_KEY = 'mozul_admin_token';
  private http = inject(HttpClient);
  private router = inject(Router);

  isAuthenticated = signal(this.loadToken() !== null);

  private loadToken(): string | null {
    try { return localStorage.getItem(this.TOKEN_KEY); } catch { return null; }
  }

  getToken(): string | null {
    return this.loadToken();
  }

  login(password: string) {
    return this.http.post<{ token: string }>(`${environment.apiUrl}/admin/login`, { password });
  }

  setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
    this.isAuthenticated.set(true);
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    this.isAuthenticated.set(false);
    this.router.navigate(['/admin/login']);
  }
}
