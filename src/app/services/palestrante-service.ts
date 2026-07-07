import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Palestrante } from '../models/palestrante.model';
import { catchError, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PalestranteService {
  private http = inject(HttpClient);
  private readonly urlValida = 'http://localhost:3001/api/palestrantes';
  private readonly urlInvalida = 'http://localhost:3001/api/palestrantes-rota-invalida';

  urlEstaInvalida = signal(false);

  alternarUrl() {
    this.urlEstaInvalida.update((v) => !v);
  }

  buscarPalestrantes(): Observable<Palestrante[]> {
    const url = this.urlEstaInvalida() ? this.urlInvalida : this.urlValida;
    return this.http.get<Palestrante[]>(url).pipe(
      tap((palestrantes) =>
        console.log(`[Auditoria] Palestrantes recebidos da API: ${palestrantes.length}`)
      ),
      catchError((erro) => {
        console.error('[Auditoria] Falha na API:', erro.message);
        return of([]);
      })
    );
  }
}
