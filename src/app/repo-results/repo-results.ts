import { Component, computed, inject, output, signal } from '@angular/core';
import { ValueName } from '../models/repo.models';
import { DecimalPipe } from '@angular/common';
import { RepoCard } from '../repo-card/repo-card';
import { RepoSearchService } from '../repo-search.service';
import { LoadingState } from '../states/loading-state';
import { StateMessage } from '../states/state-message';

@Component({
  imports: [DecimalPipe, RepoCard, LoadingState, StateMessage],
  selector: 'app-repo-results',
  templateUrl: './repo-results.html',
})
export class Results {
  private readonly MAX_RESULTS = 1000; // GitHub search returns at most 1,000 results
  private repoSearchService = inject(RepoSearchService);

  loadMore = output();
  readonly searchResults = this.repoSearchService.searchResults;
  readonly totalCount = this.repoSearchService.totalCount;
  readonly searchStatus = this.repoSearchService.searchStatus;

  readonly fakeArray = new Array(4);
  showToolbar = computed(
    () =>
      this.searchStatus() === 'success' ||
      this.searchStatus() === 'loading' ||
      this.searchStatus() === 'rate-limited',
  );
  showList = computed(
    () => this.searchStatus() === 'success' || this.searchStatus() === 'rate-limited',
  );
  sortDisabled = computed(
    () => this.searchStatus() === 'loading' || this.searchStatus() === 'rate-limited',
  );
  shownCount = computed(() => this.searchResults().length);
  canLoadMore = computed(
    () =>
      this.shownCount() < Math.min(this.totalCount(), this.MAX_RESULTS) &&
      this.searchStatus() === 'success',
  );

  sortOptionsList: ValueName[] = [
    { value: '', name: 'Best Match' },
    { value: 'stars', name: 'Most Stars' },
    { value: 'updated', name: 'Recently Updated' },
  ];
  readonly emptyMessage = computed(() => ({
    icon: 'search_off',
    title: `No repositories match "${this.repoSearchService.query()}"`,
    text: 'Check the spelling, or try a shorter or more general word.',
  }));
  readonly STATE_MESSAGES = {
    idle: {
      icon: 'search',
      title: 'Search GitHub repositories',
      text: 'Type a name, topic or keyword to begin.',
    },
    error: {
      icon: 'warning',
      title: "Couldn't reach GitHub",
      text: 'Something went wrong while searching. Check your internet connection and try again.',
    },
  };

  onSortSelect(option: Event) {
    this.repoSearchService.setSort((option.target as HTMLSelectElement).value);
  }

  onLoadMore() {
    this.loadMore.emit();
  }
}
