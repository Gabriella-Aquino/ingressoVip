import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TarefaService {
  private tarefas = ([] = ['Confirmar buffet', 'Imprimir crachás']);

  getTarefa() {
    return this.tarefas;
  }

  addTarefa(titulo: string) {
    this.tarefas.push(titulo);
  }
}
