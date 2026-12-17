import { Service, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { finalize, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface LoginResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: {id: string; email: string}
}

@Service()
export class Auth {
  private http = inject(HttpClient);
  private readonly tokenKey = 'access_token';
  private readonly baseUrl = `${environment.supabaseUrl}/auth/v1`;

  login(email: string, password: string) {
    const headers = new HttpHeaders({ apikey: environment.supabaseKey });
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/token?grant_type=password`, { email, password }, { headers })
      .pipe(tap(res => localStorage.setItem(this.tokenKey, res.access_token)));
  }

  logout() {
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${this.getToken()}`,
    });
    return this.http
      .post(`${this.baseUrl}/logout`, {}, { headers })
      .pipe(finalize(() => localStorage.removeItem(this.tokenKey)));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
