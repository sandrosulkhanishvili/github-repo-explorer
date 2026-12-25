import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'li[appLoading]',
  template: `
    <div class="size-10 shrink-0 rounded-full bg-skeleton animate-pulse " aria-hidden="true"></div>
    <div class="flex-1 min-w-0 flex flex-col gap-3 " aria-hidden="true">
      <p
        class="  bg-skeleton animate-pulse rounded-md h-4 "
        [style.width.%]="[40, 55, 35, 45][index() % 4]"
        aria-hidden="true"
      ></p>

      <p class=" bg-skeleton animate-pulse rounded-md h-3 w-9/10" aria-hidden="true"></p>

      <div class="flex flex-wrap gap-4 items-center mt-1 text-xs text-muted" aria-hidden="true">
        <p class=" bg-skeleton animate-pulse rounded-md h-3 w-20 " aria-hidden="true"></p>
        <p class=" bg-skeleton animate-pulse rounded-md h-3 w-14 " aria-hidden="true"></p>
        <p class="bg-skeleton animate-pulse rounded-md h-3 w-28" aria-hidden="true"></p>
      </div>
    </div>
  `,

  host: {
    class:
      'flex gap-4 items-start p-5 rounded-2xl border border-line bg-linear-to-b from-surface-top to-surface',
  },
})
export class LoadingState {
  index = input.required<number>();
}
