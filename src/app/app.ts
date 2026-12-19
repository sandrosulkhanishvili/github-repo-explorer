import { Component } from '@angular/core';
import { Search } from './search/search';
import { Results } from './repo-results/repo-results';

@Component({
  imports: [Search, Results],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  temp() {
    throw new Error('Method not implemented.');
  }
}
