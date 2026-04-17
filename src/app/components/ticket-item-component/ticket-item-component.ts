import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { CardComponent } from '../card-component/card-component';
import { Ticket } from '../../models/ticket';
import { ResumoPipe } from '../../pipes/resumo.pipe';

@Component({
  selector: 'app-ticket-item-component',
  imports: [CardComponent, DatePipe, CurrencyPipe, ResumoPipe],
  templateUrl: './ticket-item-component.html',
  styleUrl: './ticket-item-component.css',
})
export class TicketItemComponent {
  ticket = input.required<Ticket>();
  cardTitle = input.required<string>();
  increase = output<number>();
  decrease = output<number>();

  handleIncrease(): void {
    this.increase.emit(this.ticket().id);
  }

  handleDecrease(): void {
    this.decrease.emit(this.ticket().id);
  }
}
