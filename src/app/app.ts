import { Component, signal } from '@angular/core';
import { Search } from './search/search';

@Component({
  imports: [Search],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
