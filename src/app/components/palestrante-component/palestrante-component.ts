import { Component, inject, OnInit, signal } from '@angular/core';
import { Palestrante } from '../../models/palestrante.model';
import { PalestranteService } from '../../services/palestrante-service';

@Component({
  selector: 'app-palestrante-component',
  templateUrl: './palestrante-component.html',
  styleUrl: './palestrante-component.css',
})
export class PalestranteComponent implements OnInit {
  private palestranteService = inject(PalestranteService);

  palestrantes = signal<Palestrante[]>([]);

  ngOnInit() {
    this.palestranteService.buscarPalestrantes().subscribe((dados) => {
      this.palestrantes.set(dados);
    });
  }
}
