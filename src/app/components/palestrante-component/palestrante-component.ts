import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { Palestrante } from '../../models/palestrante.model';
import { PalestranteService } from '../../services/palestrante-service';

const EMPRESAS = [
  'Globo', 'Stone', 'Itaú', 'Nubank', 'Mercado Livre',
  'Magalu', 'Sebrae', 'Take Blip', 'iFood', 'Banco do Brasil',
];

@Component({
  selector: 'app-palestrante-component',
  templateUrl: './palestrante-component.html',
  styleUrl: './palestrante-component.css',
})
export class PalestranteComponent implements OnInit {
  private palestranteService = inject(PalestranteService);
  private destroyRef = inject(DestroyRef);

  readonly empresas = EMPRESAS;
  readonly urlEstaInvalida = this.palestranteService.urlEstaInvalida;

  todosPalestrantes = signal<Palestrante[]>([]);
  empresaSelecionada = signal<string | null>(null);
  nomeBusca = signal('');

  private nomeBusca$ = toObservable(this.nomeBusca);

  private resultadosNome = toSignal(
    this.nomeBusca$.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((nome) => {
        const nomeTratado = nome.trim();
        return nomeTratado
          ? this.palestranteService.buscarPalestrantesPorNome(nomeTratado)
          : of([] as Palestrante[]);
      }),
    ),
    { initialValue: [] as Palestrante[] },
  );

  palestrantes = computed(() => {
    const empresa = this.empresaSelecionada();
    return empresa
      ? this.todosPalestrantes().filter((p) => p.empresa === empresa)
      : this.todosPalestrantes();
  });

  palestrantesExibidos = computed(() =>
    this.nomeBusca().trim() ? this.resultadosNome() : this.palestrantes(),
  );

  ngOnInit() {
    this.carregarPalestrantes();
  }

  selecionarEmpresa(empresa: string | null) {
    this.empresaSelecionada.set(empresa);
  }

  buscarPorNome(valor: string) {
    this.nomeBusca.set(valor);
  }

  alternarUrl() {
    this.palestranteService.alternarUrl();
    this.carregarPalestrantes();
  }

  private carregarPalestrantes() {
    this.palestranteService
      .buscarPalestrantes()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((dados) => {
        this.todosPalestrantes.set(dados);
      });
  }
}
