import { Component, computed, inject, output } from '@angular/core';
import { ValueName } from '../models/repo.models';
import { DecimalPipe } from '@angular/common';
import { RepoCard } from '../repo-card/repo-card';
import { RepoSearchService } from '../repo-search.service';

@Component({
  imports: [DecimalPipe, RepoCard],
  selector: 'app-repo-results',
  templateUrl: './repo-results.html',
})
export class Results {
  private readonly MAX_RESULTS = 1000; // GitHub search returns at most 1,000 results
  private repoSearchService = inject(RepoSearchService);

  loadMore = output();
  readonly searchResults = this.repoSearchService.searchResults;
  readonly totalCount = this.repoSearchService.totalCount;
  shownCount = computed(() => this.searchResults().length);
  canLoadMore = computed(() => this.shownCount() < Math.min(this.totalCount(), this.MAX_RESULTS));

  sortOptionsList: ValueName[] = [
    { value: '', name: 'Best Match' },
    { value: 'stars', name: 'Most Stars' },
    { value: 'updated', name: 'Recently Updated' },
  ];

  onSortSelect(option: Event) {
    this.repoSearchService.setSort((option.target as HTMLSelectElement).value);
  }

  onLoadMore() {
    this.loadMore.emit();
  }
}
