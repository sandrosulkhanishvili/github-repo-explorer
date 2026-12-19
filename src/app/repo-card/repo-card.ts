import { Component, input } from '@angular/core';
import { RepoItem } from '../models/repo.models';
import { DatePipe } from '@angular/common';
import { OpenLink } from '../helpers/open-link';
import { StarsFormatterPipe } from '../helpers/stars-formatter-pipe';

@Component({
  imports: [DatePipe, OpenLink, StarsFormatterPipe],
  selector: 'li[appRepoCard]',
  templateUrl: './repo-card.html',

  host: {
    class:
      'flex gap-4 items-start p-5 rounded-2xl border border-line bg-linear-to-b from-surface-top to-surface',
  },
})
export class RepoCard {
  repo = input.required<RepoItem>();
}
