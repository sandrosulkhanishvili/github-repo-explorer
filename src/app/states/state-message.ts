import { Component, input } from '@angular/core';
import { StateMessageModel } from '../models/repo.models';

@Component({
  imports: [],
  selector: 'app-state-message',
  template: `
    <div
      class="bg-surface border mt-5 border-line rounded-2xl py-14 px-8 flex flex-col justify-center items-center gap-3"
    >
      <div
        class="size-14 rounded-2xl {{
          stateMessage().icon === 'warning' ? 'bg-danger/12' : 'bg-skeleton'
        }} flex justify-center items-center pointer-events-none"
      >
        <span
          class="material-symbols-outlined {{
            stateMessage().icon === 'warning' ? 'text-danger' : 'text-muted'
          }}  text-2xl"
          aria-hidden="true"
          >{{ stateMessage().icon }}</span
        >
      </div>
      <h2 class="font-display text-center text-2xl font-semibold mt-2">
        {{ stateMessage().title }}
      </h2>
      <p class="text-base text-center text-muted max-w-115">{{ stateMessage().text }}</p>
      <ng-content></ng-content>
    </div>
  `,
})
export class StateMessage {
  stateMessage = input.required<StateMessageModel>();
}
