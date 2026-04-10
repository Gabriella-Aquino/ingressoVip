import { Component, EventEmitter, input, model, output } from '@angular/core';

@Component({
  selector: 'app-ticket-item-component',
  imports: [],
  templateUrl: './ticket-item-component.html',
  styleUrl: './ticket-item-component.css',
})
export class TicketItemComponent {
  eventName = input.required<string>();
  quant = model<number>(1);
  isCanceled = output<boolean>();
  COUPONS: { code: string; value: number }[] = [
    { code: 'AE26', value: 100 },
    { code: 'AE0026', value: 40 },
    { code: 'AE2026', value: 15 },
  ];
  discount = model<number>(0);

  addTicket() {
    this.quant.set(this.quant() + 1);
  }

  subtractTicket() {
    if(this.quant() <= 1) return
    this.quant.set(this.quant() - 1);
  }

  handleCancel() {
    this.isCanceled.emit(true);
  }

  handleCoupon(event: KeyboardEvent) {
    if (event.key == 'Enter') {
      const input = event.target as HTMLInputElement;
      const code = input.value.trim();
      const coupon = this.COUPONS.find((coupon) => coupon.code === code);

      if (coupon) {
        this.discount.set(coupon.value);
      }
      
      const mensage = coupon
        ? `Cupom ${coupon.code}\n valor: R$${coupon.value.toFixed(2)}`
        : 'Cupon INVALIDO';

      alert(mensage);
    }
  }
}
