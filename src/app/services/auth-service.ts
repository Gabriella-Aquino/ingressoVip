import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

interface LoginResponse {
  token: string;
  usuario: {
    id: number;
    nomeCompleto: string;
    email: string;
    perfil: string;
  };
}

const TOKEN_KEY = 'auth_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly urlLogin = 'http://localhost:3001/api/auth/login';

  private token = signal<string | null>(localStorage.getItem(TOKEN_KEY));

  estaAutenticado = computed(() => !!this.token());

  login(email: string, senha: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.urlLogin, { email, senha }).pipe(
      tap((resposta) => {
        localStorage.setItem(TOKEN_KEY, resposta.token);
        this.token.set(resposta.token);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
  }
}
