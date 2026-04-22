import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TicketItemComponent } from '../ticket-item-component/ticket-item-component';
import { Ticket } from '../../models/ticket';

@Component({
  selector: 'app-checkout-component',
  imports: [TicketItemComponent, CurrencyPipe],
  templateUrl: './checkout-component.html',
  styleUrl: './checkout-component.css',
})
export class CheckoutComponent {
  readonly coupons: { code: string; value: number }[] = [
    { code: 'AE26', value: 100 },
    { code: 'AE0026', value: 40 },
    { code: 'AE2026', value: 15 },
  ];

  tickets = signal<Ticket[]>([
    {
      id: 1,
      nome: 'Angular Conf 2026 Premium Experience',
      tipo: 'VIP',
      data: new Date('2026-09-18T09:00:00'),
      preco: 1290,
      quantidade: 1,
      loteTotal: 7,
      lotePercentual: 86,
      descricao:
        'Acesso VIP aos três dias de evento, lounge exclusivo, kit premium, assentos reservados e encontro com palestrantes convidados.',
    },
    {
      id: 2,
      nome: 'Angular Conf 2026 Passaporte Standard',
      tipo: 'STANDARD',
      data: new Date('2026-09-19T09:00:00'),
      preco: 690,
      quantidade: 1,
      loteTotal: 25,
      lotePercentual: 96,
      descricao:
        'Entrada completa para trilhas técnicas, feira de patrocinadores, networking com a comunidade e acesso às gravações oficiais.',
    },
    {
      id: 3,
      nome: 'Angular Conf 2026 Meia-Entrada Universitária',
      tipo: 'MEIA',
      data: new Date('2026-09-20T09:00:00'),
      preco: 345,
      quantidade: 1,
      loteTotal: 12,
      lotePercentual: 92,
      descricao:
        'Ingresso com valor reduzido para estudantes, acesso às palestras do dia, certificado digital e áreas de convivência do evento.',
    },
  ]);

  totalIngressos = computed(() =>
    this.tickets().reduce((accumulator, ticket) => accumulator + ticket.quantidade, 0),
  );

  ganhouBrinde = computed(() => this.totalIngressos() >= 2);

  desconto = signal(0);
  cupomAplicado = signal('');

  valorTotal = computed(() =>
    this.tickets().reduce(
      (accumulator, ticket) => accumulator + ticket.preco * ticket.quantidade,
      0,
    ),
  );

  valorFinal = computed(() => Math.max(0, this.valorTotal() - this.desconto()));

  increaseTicket(ticketId: number): void {
    this.updateQuantidade(ticketId, 1);
  }

  decreaseTicket(ticketId: number): void {
    this.updateQuantidade(ticketId, -1);
  }

  handleCoupon(event: KeyboardEvent): void {
    if (event.key !== 'Enter') {
      return;
    }

    const input = event.target as HTMLInputElement;
    const code = input.value.trim();
    const coupon = this.coupons.find((item) => item.code === code);

    if (coupon) {
      this.desconto.set(coupon.value);
      this.cupomAplicado.set(coupon.code);
    }

    const message = coupon
      ? `Cupom ${coupon.code}\n valor: R$${coupon.value.toFixed(2)}`
      : 'Cupon INVALIDO';

    alert(message);
  }

  private updateQuantidade(ticketId: number, delta: number): void {
    this.tickets.update((tickets) =>
      tickets.map((ticket) => {
        if (ticket.id !== ticketId) {
          return ticket;
        }

        const quantidade = Math.max(0, Math.min(ticket.loteTotal, ticket.quantidade + delta));
        const ingressosRestantes = ticket.loteTotal - quantidade;
        const lotePercentual = Math.round((ingressosRestantes / ticket.loteTotal) * 100);

        return {
          ...ticket,
          quantidade,
          lotePercentual,
        };
      }),
    );
  }
}
