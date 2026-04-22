export type TicketType = 'VIP' | 'STANDARD' | 'MEIA';

export interface Ticket {
  id: number;
  nome: string;
  tipo: TicketType;
  data: Date;
  preco: number;
  descricao: string;
  quantidade: number;
  loteTotal: number;
  lotePercentual: number;
}
