import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-ticket-item-component',
  imports: [],
  templateUrl: './ticket-item-component.html',
  styleUrl: './ticket-item-component.css',
})
export class TicketItemComponent {
  nomeEvento = input.required<string>();
  quantidade = model<number>(1);
  solicitarCancelamento = output<void>();

  incrementar() {
    this.quantidade.update(q => q + 1);
  }

  decrementar() {
    this.quantidade.update(q => q > 1 ? q - 1 : 1);
  }

  cancelar() {
    this.solicitarCancelamento.emit();
  }

  aplicarCupom(event: Event) {
    const input = event.target as HTMLInputElement;
    const valor = input.value;

    alert(`Buscando cupom: ${valor}`);
  }
}
