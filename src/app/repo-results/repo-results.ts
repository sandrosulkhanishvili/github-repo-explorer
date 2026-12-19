import { Component, computed, OnInit, output, signal } from '@angular/core';
import { DUMMY_DATA } from '../../dummy_data';
import { ValueName, SearchResponseRaw, toRepoItem } from '../models/repo.models';
import { DecimalPipe } from '@angular/common';
import { RepoCard } from '../repo-card/repo-card';

@Component({
  imports: [DecimalPipe, RepoCard],
  selector: 'app-repo-results',
  templateUrl: './repo-results.html',
})
export class Results implements OnInit {
  private readonly MAX_RESULTS = 1000; // GitHub search returns at most 1,000 results
  DUMMY_DATA: SearchResponseRaw = DUMMY_DATA;
  loadMore = output();
  searchResults = signal(toRepoItem(DUMMY_DATA.items));
  totalCount = signal(DUMMY_DATA.total_count);
  shownCount = computed(() => this.searchResults().length);
  canLoadMore = computed(() => this.shownCount() < Math.min(this.totalCount(), this.MAX_RESULTS));
  sortOption = signal('');
  sortOptionsList: ValueName[] = [
    { value: '', name: 'Best Match' },
    { value: 'stars', name: 'Most Stars' },
    { value: 'updated', name: 'Recently Updated' },
  ];

  ngOnInit(): void {
    console.log(this.searchResults());
    console.log(this.totalCount());
  }

  onSortSelect(option: Event) {
    this.sortOption.set((option.target as HTMLSelectElement).value);
    console.log(this.sortOption());
  }

  onLoadMore() {
    this.loadMore.emit();
  }
}
