import '../../../test-setup-locale';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketItemComponent } from './ticket-item-component';
import { Ticket } from '../../models/ticket';

describe('TicketItemComponent', () => {
  let component: TicketItemComponent;
  let fixture: ComponentFixture<TicketItemComponent>;
  const ticket: Ticket = {
    id: 1,
    nome: 'VIP Experience',
    tipo: 'VIP',
    data: new Date('2026-09-18T09:00:00'),
    preco: 1290,
    quantidade: 1,
    loteTotal: 7,
    lotePercentual: 86,
    descricao: 'Descricao longa para testar o resumo do ingresso.',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('ticket', ticket);
    fixture.componentRef.setInput('cardTitle', 'VIP');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
