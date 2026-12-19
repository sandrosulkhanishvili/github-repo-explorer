import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'starsFormatter',
})
export class StarsFormatterPipe implements PipeTransform {
  transform(value: number, decimalPoint: number = 1): string {
    if (value < 1000) return value + '';
    if (value >= 1_000_000) return +(value / 1_000_000).toFixed(decimalPoint) + 'M';
    return +(value / 1000).toFixed(decimalPoint) + 'K';
  }
}
