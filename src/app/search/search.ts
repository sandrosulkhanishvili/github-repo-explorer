import { Component, inject, signal } from '@angular/core';
import { RepoSearchService } from '../repo-search.service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-search',
  templateUrl: './search.html',
})
export class Search {
  private repoSearchService = inject(RepoSearchService);
  searchInput = signal('');

  onSearchInput() {
    this.repoSearchService.setQuery(this.searchInput());
  }
}
