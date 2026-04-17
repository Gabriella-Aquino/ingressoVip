import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'resumo',
})
export class ResumoPipe implements PipeTransform {
  transform(texto: string, limite = 20): string {
    if (texto.length <= limite) {
      return texto;
    }

    return `${texto.slice(0, limite)}...`;
  }
}
