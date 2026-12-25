import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'li[appLoading]',
  template: `
    <div class="size-10 shrink-0 rounded-full bg-skeleton animate-pulse "></div>
    <div class="flex-1 min-w-0 flex flex-col gap-3 ">
      <span
        class="  bg-skeleton animate-pulse rounded-md h-4 "
        [style.width.%]="[40, 55, 35, 45][index() % 4]"
      ></span>

      <span class=" bg-skeleton animate-pulse rounded-md h-3 w-9/10"></span>

      <div class="flex flex-wrap gap-4 items-center mt-1 text-xs text-muted">
        <span class=" bg-skeleton animate-pulse rounded-md h-3 w-20 "></span>
        <span class=" bg-skeleton animate-pulse rounded-md h-3 w-14 "></span>
        <span class="bg-skeleton animate-pulse rounded-md h-3 w-28"></span>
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
