import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';
import { SqlSession } from '../models/sql-session.model';
import { HttpClient } from '@angular/common/http';

interface LoginResponse {
  success: boolean;
  message: string;
  login_sql: string;
  id_usuario: number;
}

@Injectable({
  providedIn: 'root',
})
export class SqlAuthService {
  private readonly session$ = new BehaviorSubject<SqlSession | null>(null);
  private readonly apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  login(user: string, password: string): Observable<LoginResponse> {
    const body = { user, password };

    return this.http
      .post<LoginResponse>(`${this.apiUrl}/auth/login`, body)
      .pipe(
        tap((res) => {
          if (res.success) {
            this.session$.next({
              user: res.login_sql,
              password,
              idUsuario: res.id_usuario
            });
          }
        }),
        catchError((error) => {
          this.session$.next(null);
          return throwError(() => error);
        }),
      );
  }

  logout(): void {
    this.session$.next(null);
  }

  setSession(session: SqlSession): void {
    this.session$.next(session);
  }

  clearSession(): void {
    this.session$.next(null);
  }

  getSession(): SqlSession | null {
    return this.session$.value;
  }

  sessionChanges(): Observable<SqlSession | null> {
    return this.session$.asObservable();
  }

  isLoggedIn(): boolean {
    return !!this.session$.value;
  }

  getIdUsuario(): number | null {
    return this.session$.value?.idUsuario ?? null;
  }
}
