import { Directive } from '@angular/core';

@Directive({
  selector: 'a[appOpenLink]',
  host: { target: '_blank', rel: 'noopener' },
})
export class OpenLink {}
