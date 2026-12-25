import { computed, Service, signal } from '@angular/core';
import { RepoItem, RepoRawItem } from './models/repo.models';
import { DUMMY_DATA } from '../dummy_data';

@Service()
export class RepoSearchService {
  private _allResults = signal(this.toRepoItem(DUMMY_DATA.items));
  //   private _totalCount = signal(DUMMY_DATA.total_count); //!temp
  private _query = signal('');
  private sortOption = signal('');
  readonly searchResults = computed(() =>
    this._allResults().filter((curr) => curr.name.toLowerCase().includes(this._query())),
  );

  totalCount = computed(() => this.searchResults().length); //this._totalCount.asReadonly(); //!will change once hhtp is connected

  setSort(sortOption: string) {
    this.sortOption.set(sortOption);
  }

  setQuery(searchInput: string) {
    this._query.set(searchInput.toLowerCase().trim());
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
