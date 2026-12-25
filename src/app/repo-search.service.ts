import { computed, Service, signal } from '@angular/core';
import { RepoItem, RepoRawItem, SearchStatus } from './models/repo.models';
import { DUMMY_DATA } from '../dummy_data';

@Service()
export class RepoSearchService {
  private _allResults = signal(this.toRepoItem(DUMMY_DATA.items));
  //   private _totalCount = signal(DUMMY_DATA.total_count); //!temp
  private timeoutId: ReturnType<typeof setTimeout> | undefined;
  private _searchStatus = signal<SearchStatus>('idle');
  private sortOption = signal('');
  private _searchResults = signal<RepoItem[]>([]);
  private _query = signal('');

  searchResults = this._searchResults.asReadonly();
  searchStatus = this._searchStatus.asReadonly();
  query = this._query.asReadonly();
  totalCount = computed(() => this._searchResults().length); //this._totalCount.asReadonly(); //!will change once hhtp is connected

  setSort(sortOption: string) {
    this.sortOption.set(sortOption);
  }

  setQuery(searchInput: string) {
    this._query.set(searchInput.trim());
    const query = searchInput.toLowerCase().trim();
    clearTimeout(this.timeoutId);
    if (query === '') {
      this._searchStatus.set('idle');
      this._searchResults.set([]);
      return;
    }
    this._searchStatus.set('loading');
    this.timeoutId = setTimeout(() => {
      this._searchResults.set(
        this._allResults().filter((curr) => curr.name.toLowerCase().includes(query)),
      );
      if (this._searchResults().length === 0) {
        this._searchStatus.set('empty');
      } else {
        this._searchStatus.set('success');
      }
    }, 800);
  }

  private toRepoItem(rawData: RepoRawItem[]): RepoItem[] {
    return rawData.map((item) => ({
      id: item.id,
      name: item.name,
      owner: item.owner.login,
      avatarUrl: item.owner.avatar_url,
      htmlUrl: item.html_url,
      description: item.description,
      language: item.language,
      stars: item.stargazers_count,
      updatedAt: item.updated_at,
    }));
  }
}
